 var parseHeadline = function(str) {
   var headlineRegExp =  /^(\#{1,6})([^\#\n]+)$/m;
   var stra = [];
   while ((stra = headlineRegExp.exec(str)) !== null) {
     count = stra[1].length;
     str = str.replace(stra[0], '<h' + count + '>' + stra[2].trimRight() + '</h' + count + '>' + '\n');
   }
   return str;
 }

 var parseBold = function(str) {
   var boldRegExp = /\*\*([^\*\*]+)\*\*/g;
   return str.replace(boldRegExp, '<strong>$1</strong>');
 }

 var parseItalic = function(str) {
   var italicRegExp = /\*([^\*]+)\*/g;
   return str.replace(italicRegExp, '<em>$1</em>');
 }

 var parseStrikethrough = function(str) {
   var strikeRegExp = /\~\~([^\~\~]+)\~\~/g;
   return str.replace(strikeRegExp, '<strike>$1</strike>');
 }

 var parseLink = function(str) {
   var linkRegExp = /\[([^\]]+)\]\(([^\)]+)\)/g;
   return str.replace(linkRegExp, '<a href="$2">$1</a>');
 }

 var parseHorizontalRule = function(str) {
   var hrRegExp = /^---$/m;
   return str.replace(hrRegExp, '<hr>');
 }

var markdown = {
  parse: function (str, strict) {
    'use strict';
    str = parseHeadline(str);
    str = parseBold(str);
    str = parseItalic(str);
    str = parseStrikethrough(str);
    str = parseLink(str);
    str = parseHorizontalRule(str);
    return str;
  }
};

module.exports = markdown;
