import {isXmlElementNode, isXmlTextNode, XmlNode} from 'simple_xml';

const determinativeTagName = 'd';
const fragmentaryStringPattern = /^([-x …𒉽𒀹〈〉]|\(-\))*$/u;

function isFragmentaryString(s: string): boolean {
  return fragmentaryStringPattern.test(s);
}

export function containsPreservedSign(node: XmlNode): boolean {
  if (isXmlElementNode(node)) {
    if (node.tagName === determinativeTagName) {
      return false;
    }
    if (node.tagName === 'c' && node.attributes['type'] === 'sign') {
      return false;
    }
    return node.children.some(containsPreservedSign);
  } else if (isXmlTextNode(node)) {
    return !isFragmentaryString(node.textContent);
  } else {
    return false;
  }
}
