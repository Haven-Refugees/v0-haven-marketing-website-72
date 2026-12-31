/** Where the Language Program lives in each language: a section of the redesigned For Newcomers page
 *  in English and Ukrainian, and the older standalone page everywhere else until it is translated. */
export function languageProgramPath(locale: string): string {
  return locale === "en" || locale === "uk" ? "/for-newcomers#program" : "/language-refugees"
}
