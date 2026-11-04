import { bootstrapApplication } from '@angular/platform-browser';
import { registerLocaleData } from '@angular/common';
import { defineCustomElements } from '@ionic/pwa-elements/loader';
import localeDe from '@angular/common/locales/de';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  arrowForwardOutline,
  arrowUpOutline,
  backspaceOutline,
  cameraOutline,
  caretDownOutline,
  checkboxOutline,
  checkmarkOutline,
  closeOutline,
  cloudDownloadOutline,
  copyOutline,
  createOutline,
  helpOutline,
  imageOutline,
  imagesOutline,
  informationCircle,
  languageOutline,
  listOutline,
  locationOutline,
  lockClosedOutline,
  logInOutline,
  logoGooglePlaystore,
  mailOutline,
  openOutline,
  personOutline,
  phonePortraitOutline,
  qrCodeOutline,
  reloadOutline,
  rocketOutline,
  saveOutline,
  settingsOutline,
  trashOutline,
  trashBinOutline,
  volumeHighOutline,
} from 'ionicons/icons';

import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

// Register Ionicons used in the application
addIcons({
  'arrow-back-outline': arrowBackOutline,
  'arrow-forward-outline': arrowForwardOutline,
  'arrow-up-outline': arrowUpOutline,
  'backspace-outline': backspaceOutline,
  'camera-outline': cameraOutline,
  'caret-down-outline': caretDownOutline,
  'checkbox-outline': checkboxOutline,
  'checkmark-outline': checkmarkOutline,
  'close-outline': closeOutline,
  'cloud-download': cloudDownloadOutline,
  'copy-outline': copyOutline,
  'create-outline': createOutline,
  'help-outline': helpOutline,
  'image-outline': imageOutline,
  'images-outline': imagesOutline,
  'information-circle': informationCircle,
  'language-outline': languageOutline,
  'list-outline': listOutline,
  'location-outline': locationOutline,
  'lock-closed': lockClosedOutline,
  'log-in-outline': logInOutline,
  'logo-google-playstore': logoGooglePlaystore,
  'mail-outline': mailOutline,
  'open-outline': openOutline,
  'person-outline': personOutline,
  'phone-portrait': phonePortraitOutline,
  'qr-code-outline': qrCodeOutline,
  'reload-outline': reloadOutline,
  'rocket-outline': rocketOutline,
  'save-outline': saveOutline,
  'settings-outline': settingsOutline,
  'trash-outline': trashOutline,
  'trash-bin-outline': trashBinOutline,
  'volume-high-outline': volumeHighOutline,
});

/**
 * Register PWA Components like Camera, File, etc. for use in the application on Web
 */
void defineCustomElements(window);

/**
 * Registers the German locale data for number and date pipes.
 */
registerLocaleData(localeDe);

/**
 * Bootstraps the Angular/Ionic application with the root component and application configuration.
 */
void bootstrapApplication(AppComponent, appConfig);
