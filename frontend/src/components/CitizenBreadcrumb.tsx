import { ChevronRight, Home, LucideIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface BreadcrumbItem {
  name: string;
  href: string;
  icon?: LucideIcon;
}

const CitizenBreadcrumb = () => {
  const location = useLocation();

  const getBreadcrumbs = (): BreadcrumbItem[] => {
    const path = location.pathname;
    const segments = path.split('/').filter(Boolean);

    const breadcrumbs: BreadcrumbItem[] = [{ name: 'Dashboard', href: '/citizen/dashboard', icon: Home }];

    if (segments.includes('profile')) {
      breadcrumbs.push({ name: 'My Profile', href: '/citizen/profile' });
    } else if (segments.includes('schemes')) {
      breadcrumbs.push({ name: 'Eligible Schemes', href: '/citizen/schemes' });
    } else if (segments.includes('applications')) {
      breadcrumbs.push({ name: 'My Applications', href: '/citizen/applications' });
    } else if (segments.includes('feedback')) {
      breadcrumbs.push({ name: 'Feedback', href: '/citizen/feedback' });
    } else if (segments.includes('notifications')) {
      breadcrumbs.push({ name: 'Notifications', href: '/citizen/notifications' });
    }

    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <nav className="flex items-center space-x-2 text-sm text-charcoal/60 mb-6">
      {breadcrumbs.map((crumb, index) => (
        <div key={crumb.href} className="flex items-center">
          {index > 0 && <ChevronRight className="h-4 w-4 mx-2" />}
          {index === breadcrumbs.length - 1 ? (
            <span className="text-charcoal font-medium">{crumb.name}</span>
          ) : (
            <Link
              to={crumb.href}
              className="hover:text-primary-green transition-colors flex items-center"
            >
              {crumb.icon && <crumb.icon className="h-4 w-4 mr-1" />}
              {crumb.name}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
};

export default CitizenBreadcrumb;