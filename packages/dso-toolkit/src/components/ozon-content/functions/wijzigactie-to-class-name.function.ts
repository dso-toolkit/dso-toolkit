import { OzonContentWijzigactie } from "../ozon-content.interfaces";

export function wijzigactieToClassName(wijzigactie: OzonContentWijzigactie | undefined): string | undefined {
  if (wijzigactie === "voegtoe") {
    return "editaction-add";
  }

  if (wijzigactie === "verwijder") {
    return "editaction-remove";
  }

  return undefined;
}
