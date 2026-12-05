import { useTranslation } from 'react-i18next';
import { downloadChanges } from './changesFileManager';
import { downloadNumericIDs } from '../numericIDs/files/numericIDsFileManager';
import { downloadEnglishTranslations } from '../translations/files/englishTranslationsFileManager';
import { downloadReferences } from '../references/files/referencesFileManager';
import { blueButtonClasses } from '../../../defaultDesign';

const additionalFileDownloadQuestion = 'Export English translations, references, and stem numbers?';

export function ChangesDownloader() {
  
  const {t} = useTranslation('common');
  
  return (
    <button
      type="button"
      className={blueButtonClasses}
      onClick={() => {
        downloadChanges();
        if (confirm(additionalFileDownloadQuestion)) {
          downloadEnglishTranslations();
          downloadReferences();
          downloadNumericIDs();
        }
      }}>
      {t('exportChanges')}
    </button>
  );
}
