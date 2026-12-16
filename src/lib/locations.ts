export type StoreHour = {
  days: string;
  hours: string;
  schemaHours?: string;
};

export type ShowroomLocation = {
  slug: string;
  name: string;
  shortName: string;
  phone: string;
  phoneDisplay: string;
  maps: string;
  address: string;
  postalAddress: {
    streetAddress: string;
    addressLocality: string;
    postalCode: string;
  };
  hours: StoreHour[];
};

export const locations: {
  mckenzie: ShowroomLocation;
  unionCity: ShowroomLocation;
  social: {
    facebook: string;
    googleBusiness: string;
  };
} = {
  mckenzie: {
    slug: "mckenzie",
    name: "McKenzie Showroom",
    shortName: "McKenzie",
    phone: "tel:+17313527591",
    phoneDisplay: "(731) 352-7591",
    maps: "https://maps.app.goo.gl/gFD5TbrXmpPdkAKU9",
    address: "26 Broadway Street, McKenzie, TN 38201",
    postalAddress: {
      streetAddress: "26 Broadway Street",
      addressLocality: "McKenzie",
      postalCode: "38201",
    },
    hours: [
      { days: "Monday–Tuesday", hours: "10:00 AM–5:00 PM", schemaHours: "Mo-Tu 10:00-17:00" },
      { days: "Wednesday", hours: "10:00 AM–4:00 PM", schemaHours: "We 10:00-16:00" },
      { days: "Thursday–Friday", hours: "10:00 AM–5:00 PM", schemaHours: "Th-Fr 10:00-17:00" },
      { days: "Saturday", hours: "10:00 AM–4:00 PM", schemaHours: "Sa 10:00-16:00" },
      { days: "Sunday", hours: "Closed" },
    ],
  },

  unionCity: {
    slug: "union-city",
    name: "Union City Showroom",
    shortName: "Union City",
    phone: "tel:+17318855777",
    phoneDisplay: "(731) 885-5777",
    maps: "https://maps.app.goo.gl/LwRo3MbsjddsmVTS7",
    address: "1752 West Reelfoot Avenue, Union City, TN 38261",
    postalAddress: {
      streetAddress: "1752 West Reelfoot Avenue",
      addressLocality: "Union City",
      postalCode: "38261",
    },
    hours: [
      { days: "Monday–Friday", hours: "10:00 AM–5:00 PM", schemaHours: "Mo-Fr 10:00-17:00" },
      { days: "Saturday", hours: "10:00 AM–4:00 PM", schemaHours: "Sa 10:00-16:00" },
      { days: "Sunday", hours: "Closed" },
    ],
  },

  social: {
    facebook: "https://www.facebook.com/premierfurnitureuc",
    googleBusiness: "https://maps.app.goo.gl/n2hLVLsnWWR6dn8R9",
  },
};

export const showrooms = [locations.mckenzie, locations.unionCity];
