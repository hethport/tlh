import { SingleMorphologicalAnalysisWithoutEnclitics } from '../../../model/morphologicalAnalysis';
import { openingBracket, closingBracket,
  unknownMeaningSymbol, unclearPartOfSpeechSymbol
} from '../common/symbols';
import { removeMacron } from '../common/utils';

const fragmentaryWordMorphTag = '';
const initialFragmentarySignsPattern = /^(x-?)+/;
const finalFragmentarySignsPattern = /(-?x)+$/;
const initialFragmentarySignsAfterBracketPatttern = /(?<=^\])-?(x-?)+/;
const finalFragmentarySignsBeforeBracketPatttern = /(-?x)+-?(?=\[$)/;

export function generateFragmentaryWordSegmentation(transcription: string): string {
  transcription = removeMacron(transcription);
  return transcription
    .replace(initialFragmentarySignsPattern, closingBracket)
    .replace(finalFragmentarySignsPattern, openingBracket)
    .replace(initialFragmentarySignsAfterBracketPatttern, '')
    .replace(finalFragmentarySignsBeforeBracketPatttern, '');
}

export function generateFragmentaryWordAnalysis(transcription: string, setUnknownMeaning: boolean): SingleMorphologicalAnalysisWithoutEnclitics {
  const ma: SingleMorphologicalAnalysisWithoutEnclitics = {
    number: 1,
    referenceWord: generateFragmentaryWordSegmentation(transcription),
    translation: setUnknownMeaning ? unknownMeaningSymbol : '',
    analysis: fragmentaryWordMorphTag,
    paradigmClass: unclearPartOfSpeechSymbol,
    determinative: '',
    _type: 'SingleMorphAnalysisWithoutEnclitics',
    encliticsAnalysis: undefined,
    selected: false,
  };
  return ma;
}
