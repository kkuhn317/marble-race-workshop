export const featuredItemId = 1281;
export const featuredPreviewUri = "/featured/item-1281.png";

export const featuredHistory = [
  {
    "ItemId": 10002,
    "FeaturedAt": "2026-09-07T23:04:06.000Z"
  },
  {
    "ItemId": 726,
    "FeaturedAt": "2026-09-14T15:51:33.000Z"
  },
  {
    "ItemId": 749,
    "FeaturedAt": "2026-09-20T02:47:43.000Z"
  },
  {
    "ItemId": 705,
    "FeaturedAt": "2026-09-27T20:42:52.165Z"
  },
  {
    "ItemId": 1284,
    "FeaturedAt": "2026-10-06T15:02:21.004Z"
  },
  {
    "ItemId": 10037,
    "FeaturedAt": "2026-10-11T18:05:20.232Z"
  },
  {
    "ItemId": 10026,
    "FeaturedAt": "2026-10-20T00:33:10.152Z"
  },
  {
    "ItemId": 923,
    "FeaturedAt": "2026-10-25T20:38:45.496Z"
  },
  {
    "ItemId": 10045,
    "FeaturedAt": "2026-11-08T17:39:20.383Z"
  },
  {
    "ItemId": 1268,
    "FeaturedAt": "2026-11-15T16:29:28.388Z"
  },
  {
    "ItemId": 702,
    "FeaturedAt": "2026-11-22T17:49:14.078Z"
  },
  {
    "ItemId": 875,
    "FeaturedAt": "2026-11-30T17:53:37.102Z"
  },
  {
    "ItemId": 10007,
    "FeaturedAt": "2026-12-06T20:47:00.578Z"
  },
  {
    "ItemId": 10049,
    "FeaturedAt": "2026-12-13T19:39:08.526Z"
  },
  {
    "ItemId": 707,
    "FeaturedAt": "2026-12-21T21:42:45.208Z"
  },
  {
    "ItemId": 1281,
    "FeaturedAt": "2026-12-27T20:10:16.726Z"
  }
];

export function isFeaturedItemId(id) {
  return Number.isSafeInteger(featuredItemId) && Number(id) === featuredItemId;
}

export function applyFeaturedItem(item, selectedId = featuredItemId, history = featuredHistory) {
  const featured = Number.isSafeInteger(selectedId) && Number(item.Id) === selectedId;
  const featureDates = history.filter((entry) => Number(entry.ItemId) === Number(item.Id)).map((entry) => entry.FeaturedAt);
  const result = { ...item, Featured: featured, FeatureDates: featureDates, FeaturedCount: featureDates.length, PreviouslyFeatured: featureDates.length > 0 };
  return featured
    ? { ...result, PreviewUri: selectedId === featuredItemId && featuredPreviewUri ? featuredPreviewUri : `/featured/item-${selectedId}.png` }
    : result;
}

export function compareFeaturedItems(left, right) {
  return Number(Boolean(right.Featured)) - Number(Boolean(left.Featured));
}
