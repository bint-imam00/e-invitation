import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import MediaCenterPressKit from './pages/media-center-press-kit';
import EventRegistrationPortal from './pages/event-registration-portal';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<EventRegistrationPortal />} />
        <Route path="/media-center-press-kit" element={<MediaCenterPressKit />} />
        <Route path="/event-registration-portal" element={<EventRegistrationPortal />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
