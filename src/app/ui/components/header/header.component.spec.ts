import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule, ModalController } from '@ionic/angular';

import { HeaderComponent } from './header.component';
import { TranslateService } from '@ngx-translate/core';
import { UtilsService } from '@app/services/utils.service';
import { Tab, WorkflowStep } from '@app/shared/enums';
import { BehaviorSubject, Subject } from 'rxjs';
import { createTranslateServiceMock } from '@testing/translate-service.mock';
import { ConnectivityService } from '@app/services/connectivity.service';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let utilsService: UtilsService;
  let connectionServiceSpy: jasmine.SpyObj<ConnectivityService>;

  const modalControllerSpy = jasmine.createSpyObj('ModalController', [
    'create',
  ]);
  const logoClickedSub = new Subject<boolean>();
  const workflowChangedSub = new Subject<WorkflowStep>();
  const backButtonClickedSub = new Subject<void>();
  const showBackButtonSub = new BehaviorSubject<boolean>(false);
  const offlineChangedSub = new BehaviorSubject<boolean>(false);
  const _isSmallScreen = false;
  const utilsServiceMock = {
    get isSmallScreen() {
      return _isSmallScreen;
    },
    isShowIonTabBar: true,
    navigateToTab: jasmine.createSpy('navigateToTab'),
    openHelpModal: jasmine
      .createSpy('openHelpModal')
      .and.returnValue(Promise.resolve()),
    navigateToTabWithParams: jasmine.createSpy('navigateToTabWithParams'),
    logoClickedSub,
    logoClicked$: logoClickedSub.asObservable(),
    workflowChangedSub,
    workflowChanged$: workflowChangedSub.asObservable(),
    offlineChanged$: offlineChangedSub.asObservable(),
    backButtonClickedSub,
    backButtonClicked$: backButtonClickedSub.asObservable(),
    showBackButtonSub,
    showBackButton$: showBackButtonSub.asObservable(),
  };
  connectionServiceSpy = jasmine.createSpyObj('ConnectivityService', [], {
    offlineChanged$: offlineChangedSub.asObservable(),
  });

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [],
      imports: [IonicModule.forRoot(), HeaderComponent],
      providers: [
        { provide: TranslateService, useValue: createTranslateServiceMock() },
        { provide: ModalController, useValue: modalControllerSpy },
        { provide: UtilsService, useValue: utilsServiceMock },
        { provide: ConnectivityService, useValue: connectionServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    utilsService = TestBed.inject(UtilsService);
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call utilsService.openHelpModal', async () => {
    await component.openHelpModal();
    expect(utilsService.openHelpModal).toHaveBeenCalled();
  });

  it('should call utilsService.navigateToTab with Tab.MainFeature and Tab.Settings', () => {
    component.goToMainFeature();
    expect(utilsService.navigateToTab).toHaveBeenCalledWith(Tab.MainFeature);

    component.goToSettings();
    expect(utilsService.navigateToTab).toHaveBeenCalledWith(Tab.Settings);
  });

  it('should return correct values for onMainFeatureTab and onSettingsTab', () => {
    component.currentTab = Tab.MainFeature;

    expect(component.onMainFeatureTab).toBeTrue();
    expect(component.onSettingsTab).toBeFalse();
  });

  it('should navigate to Tab.Settings with params and emit logoClickedSub after 500ms', (done) => {
    spyOn(utilsService.logoClickedSub, 'next');
    component.goToSettingsAndOpenFeedback();

    expect(utilsService.navigateToTabWithParams).toHaveBeenCalledWith(
      Tab.Settings,
      { open: 'z-control' },
    );
    setTimeout(() => {
      expect(utilsService.logoClickedSub.next).toHaveBeenCalledWith(true);
      done();
    }, 510);
  });

  it('should return true for isLargeScreen if utilsService.isSmallScreen is false', () => {
    Object.defineProperty(utilsService, 'isSmallScreen', { get: () => false });
    expect(component.isLargeScreen).toBeTrue();
  });

  it('should return false for isLargeScreen if utilsService.isSmallScreen is true', () => {
    Object.defineProperty(utilsService, 'isSmallScreen', { get: () => true });
    expect(component.isLargeScreen).toBeFalse();
  });

  describe('showBackButton', () => {
    it('should set showBackButton to true when workflowChanged$ emits a relevant workflow step', () => {
      const relevantSteps: WorkflowStep[] = [
        WorkflowStep.DisplayExtractedText,
        WorkflowStep.DisplayResultsFromStorage,
        WorkflowStep.ManageHistory,
      ];

      relevantSteps.forEach((step: WorkflowStep) => {
        utilsService.workflowChangedSub.next(step);

        expect(component.showBackButton).toBeTrue();
      });
    });

    it('should set showBackButton to false when workflowChanged$ emits a non-relevant workflow step', () => {
      const nonRelevantSteps: WorkflowStep[] = [
        WorkflowStep.SelectPhoto,
        WorkflowStep.AddPhotoInfo,
        WorkflowStep.UpdatePhotoInfo,
      ];

      nonRelevantSteps.forEach((step: WorkflowStep) => {
        utilsService.workflowChangedSub.next(step);

        expect(component.showBackButton).toBeFalse();
      });
    });
  });

  it('should emit backButtonClicked$ when the back button is clicked', () => {
    const spy = spyOn(utilsService.backButtonClickedSub, 'next');
    component.goBack(new Event('click'));

    expect(spy).toHaveBeenCalledWith(true);
  });

  it('should show offline status in the header when offlineChanged$ emits true', () => {
    component.currentTab = Tab.MainFeature;
    offlineChangedSub.next(true);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('HEADER.NETWORK_OFFLINE');
  });

  it('should subscribe to showBackButton$ and update showBackButton accordingly', () => {
    component.showBackButton = false;
    showBackButtonSub.next(true);
    fixture.detectChanges();
    expect(component.showBackButton).toBeTrue();

    showBackButtonSub.next(false);
    fixture.detectChanges();
    expect(component.showBackButton).toBeFalse();
  });

  it('should unsubscribe from all subscriptions on destroy', () => {
    const subscription1 = jasmine.createSpyObj('Subscription', ['unsubscribe']);
    const subscription2 = jasmine.createSpyObj('Subscription', ['unsubscribe']);
    (component as any).subscriptions = [subscription1, subscription2];

    (component as any).ngOnDestroy();

    expect(subscription1.unsubscribe).toHaveBeenCalled();
    expect(subscription2.unsubscribe).toHaveBeenCalled();
  });
});
