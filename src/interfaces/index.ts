/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactNode } from "react";
import { jsPDF } from "jspdf";

export interface IRouteProps {
  isAllowed: boolean;
  redirectPath: string;
  children: ReactNode;
  data?: unknown;
}

export interface IFormInput {
  email: string;
  password: string;
}

export interface ILoginInput {
  lable: "Email" | "Password";
  name: "email" | "password";
  placeholder: string;
  type: string;
  validation: {
    required: boolean;
    minLength?: number;
    pattern?: RegExp;
  };
}

export interface IBusinesses {
  bookingsCount: number;
  claimed: boolean;
  isApproved: boolean;
  isRecommended: boolean;
  name: string;
  serviceProviderBranch: {
    createdAt: string;
    name: string;
    pics: string[];
  };
  serviceProviderBranchActivitiesCount: number;
  _id: string;
  image?: File[];
}

export interface IUser {
  _id: number;
  name: string;
  email: string;
  phoneNumber: string;
  profilePictureUrl?: string;
}

export interface IActivity {
  _id: number;
  localizedName: {
    en: string;
    pl: string;
  };
  logoPictureUrl: string;
  isStarred: boolean;
  isAddedNew: boolean;
  isComingSoon: boolean;
  labelNameSingular: {
    en: string;
    pl: string;
  };
  labelNamePlural: {
    en: string;
    pl: string;
  };
}

export interface IActivityPayload {
  localizedName: {
    en: string;
    pl: string;
  };
  logoPictureUrl: string;
  isStarred: boolean;
  isAddedNew: boolean;
  isComingSoon: boolean;
  labelNameSingular: {
    en: string;
    pl: string;
  };
  labelNamePlural: {
    en: string;
    pl: string;
  };
}

export interface IContactFormData {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface ICountryData {
  _id: string;
  name: string;
  currency: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// ** Dashboard

export interface jsPDFWithAutoTable extends jsPDF {
  autoTable: (options: any) => void;
}

interface Booking {
  name: string;
  booker: string;
  createdDate: string;
}

interface User {
  name: string;
  email: string;
  phoneNumber: string;
}

interface Business {
  name: string;
  approved: boolean;
  createdOn: string;
}

export interface Data {
  users: number;
  businesses: number;
  activities: number;
  contactForms: number;
  countries: number;
  cities: number;
  booking: {
    overall: number;
    online: number;
    offline: number;
    accepted: number;
    declined: number;
    pending: number;
    canceled: number;
    completed: number;
    confirmed: number;
    totalProfit?: number;
  };
  revenue: number;
  latestBookings: Booking[];
  latestUsers: User[];
  latestBusinesses: Business[];
}

export interface IDashboardLatestSection {
  latestBookings: Booking[];
  latestUsers: User[];
  latestBusinesses: Business[];
}
