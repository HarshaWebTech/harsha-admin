export interface NavItem {
  label: string;
  icon: string;
  route: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    icon: 'dashboard',
    route: '/dashboard'
  },
  {
    label: 'Employees',
    icon: 'groups',
    route: '/employees'
  },
  {
    label: 'Departments',
    icon: 'apartment',
    route: '/departments'
  },
  {
    label: 'Attendance',
    icon: 'event_available',
    route: '/attendance'
  },
  {
    label: 'Leave',
    icon: 'beach_access',
    route: '/leave'
  },
  {
    label: 'Settings',
    icon: 'settings',
    route: '/settings'
  }
];