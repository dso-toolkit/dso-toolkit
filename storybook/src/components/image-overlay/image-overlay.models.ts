import { ImageOverlayWijzigactie } from "dso-toolkit";

import { Image } from "../image/image.models.js";

export interface ImageOverlay {
  image: Image;
  title?: string;
  bijschrift?: string;
  wijzigactie?: ImageOverlayWijzigactie;
}
