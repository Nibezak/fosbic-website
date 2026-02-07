import React from 'react';

export interface NavLink {
  name: string;
  path: string;
}

export interface CommodityItem {
  name: string;
  description: string;
  image: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}