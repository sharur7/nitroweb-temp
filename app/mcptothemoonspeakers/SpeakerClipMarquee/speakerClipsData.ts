export type SpeakerClip = {
  file: string;
  /** Google Drive file ID — required for thumbnail + playback */
  id: string;
  /** Optional speaker name; falls back to defaultLabel when empty */
  name?: string;
};

export const SPEAKER_CLIPS: SpeakerClip[] = [
  { file: "IMG_4884.MOV", id: "11zZwjyRr_gxOFhzrqNMGCSJnYORYhvBM", name: "" },
  { file: "IMG_4885.MOV", id: "1pJXZOAs9Xk4YX9lkifo1sGRZhtFCDk7i", name: "" },
  { file: "IMG_4886.MOV", id: "1aWliX0vDIDcOKespxHSVetf68f8VHaOz", name: "" },
  { file: "IMG_4888.MOV", id: "10KQqFtRXIHgSJCCg668FCr0zjHXUoX36", name: "" },
  { file: "IMG_4889.MOV", id: "1wXXyGHY5CVTVUM5PeI4Vl4ea43OkQd9L", name: "" },
  { file: "IMG_4890.MOV", id: "1h7Al7XFPndOLshtgP_y3i9tgYR9vakhW", name: "" },
  { file: "IMG_4895.MOV", id: "1EUZPYBEFVi75SI59gsQlSM-k8AU5k6D4", name: "" },
  { file: "IMG_4896.MOV", id: "1X6uq9qHZ1J4TRSIG5R3wwvk4eGw4CZsK", name: "" },
  { file: "IMG_4897.MOV", id: "1AZiGnnyVcrEezxK3OEIW2wUqxcu4z8MV", name: "" },
  { file: "IMG_4899.MOV", id: "1kpIpctDezsoAa68QQkQt-Cf42SSMY0ch", name: "" },
  { file: "IMG_4900.MOV", id: "1yTVRJlssF4FmNazQ9T4NrGVjf3SiH6SJ", name: "" },
  { file: "IMG_4901.MOV", id: "1ZDPoN7scKYjzf2COUeKGxERMM6SxGN_7", name: "" },
  { file: "IMG_4902.MOV", id: "1AEObaGk5siqk-n0HHNu4AlQuGJoSg9RQ", name: "" },
  { file: "IMG_4904.MOV", id: "16GpN3B22vvUejlIoptdvMGjjD5GaBlqI", name: "" },
  { file: "IMG_4905.MOV", id: "17Yv1uCsQjNx77NZCmT_LtI5EZDN4WlIs", name: "" },
  { file: "IMG_4906.MOV", id: "1x6tbcZjSLUfgZ1VveSPa55mL-TD3PjiB", name: "" },
  { file: "IMG_4912.MOV", id: "17WaMc_oqWvwqO21Kx-8WssAwBWoVBDbz", name: "" },
  { file: "IMG_4913.MOV", id: "1Qb-3DA4Zfb2kKXk_og5nsk4eaam0jmmM", name: "" },
  { file: "IMG_4915.MOV", id: "1CWY2q61s4Xh91_wuPvbehRVseSpScVVj", name: "" },
  { file: "IMG_4933.MOV", id: "1gcxo_PyuwNGuDaV8AD_Lvk6ZGGO7bbFb", name: "" },
  { file: "IMG_4934.MOV", id: "1zhAe5dcwCRivCmTNafL_VNufgeR76JDS", name: "" },
  { file: "IMG_4936.MOV", id: "1ObUpJxqV2jXO90cM-KKjH8ltNLUxdfjX", name: "" },
  { file: "IMG_4938.MOV", id: "1OUMNYJE_BWF967uzID5Y7oLAiGR2Zoth", name: "" },
  { file: "IMG_4941.MOV", id: "1v8lkNQXdi0ANrOcshnLSfNR4sn_0iCS4", name: "" },
  { file: "IMG_4942.MOV", id: "1ieOryndg-GNcVU6egQx0281DkRY2lcTZ", name: "" },
  { file: "IMG_4944.MOV", id: "1gD9Y5nV5oeAh15vILy2WTTEObadlTZj7", name: "" },
  { file: "IMG_4945.MOV", id: "1UiXrMq1dt6TCJxbRQOdrvoMxzThRAdlz", name: "" },
  { file: "IMG_4946.MOV", id: "1WHm0CV0SydB9VGPjW7XCFsTom06i4Cuz", name: "" },
  { file: "IMG_4951.MOV", id: "1p0Fk36IbaArX12UZ58Gq_tb0pVIdVh3y", name: "" },
  { file: "IMG_4953.MOV", id: "1pTBocVE6p3rz16XAaCzvgVtvLAiBOCdv", name: "" },
  { file: "IMG_4955.MOV", id: "1joesloXQx9BUefEadWoUYHjJqkGvSIF9", name: "" },
  { file: "IMG_4956.MOV", id: "1VGB_hInCZj3rSNf2GMHD4Ob9lGCiYnhB", name: "" },
  { file: "IMG_4957.MOV", id: "1yXVDJC48ZpikKhU-ozhx71BqP9a_7FJB", name: "" },
  { file: "IMG_4960.MOV", id: "1pi1SPRFNfiz0Cwl8PTNlkeGgBefCaCOk", name: "" },
  { file: "IMG_4961.MOV", id: "1XzYIFjzSwy_27FOisj6HecS8XhSmcm3B", name: "" },
  { file: "IMG_4962.MOV", id: "14Gog5a_BisUHZNIlOX1ZrCBeSZk6UHD0", name: "" },
  { file: "IMG_4968.MOV", id: "1c3ttL9IdijlnBr8SF9oZTYsddY6t8N1r", name: "" },
  { file: "IMG_4970.MOV", id: "1Uv1VPm_-3cd01kpauZoaM6HKnuBp9Qug", name: "" },
  { file: "IMG_4972.MOV", id: "19PyNYcv8L5fVGG-OfpvXshF9TYE1vrai", name: "" },
  { file: "IMG_5053.MOV", id: "1Ztk7TIGg4fYBsfqrBqDi4TOYYXsPrfB3", name: "" },
  { file: "IMG_5061.MOV", id: "1Cto6BEkq_1IgZpvQAjN0adS0aKH04VfA", name: "" },
];

export const DEFAULT_DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1gRf1gPtv7nSGEp2SSGrfw5i4Ak_H6GNl?usp=drive_link";
