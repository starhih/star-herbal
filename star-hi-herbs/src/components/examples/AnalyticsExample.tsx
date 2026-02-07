"use client";

import { Button } from "@/components/ui/button";
import { analytics, clarityTrack } from "@/lib/analytics";

// Example component showing how to use analytics tracking
export default function AnalyticsExample() {
  const handleFormSubmit = () => {
    // Track form submission
    analytics.trackFormSubmission('contact_form');
    
    // Custom Clarity event
    clarityTrack('form_interaction', {
      form_type: 'contact',
      page: 'home'
    });
  };

  const handleDownload = () => {
    // Track file download
    analytics.trackDownload('product_catalog.pdf', 'pdf');
  };

  const handleProductClick = (productName: string) => {
    // Track product interest
    analytics.trackProductInterest(productName, 'view_details');
  };

  const handleContactClick = (method: string) => {
    // Track contact method
    analytics.trackContact(method);
  };

  return (
    <div className="space-y-4 p-4">
      <h3 className="text-lg font-semibold">Analytics Tracking Examples</h3>
      
      <div className="space-x-2">
        <Button onClick={handleFormSubmit}>
          Submit Form (Tracked)
        </Button>
        
        <Button onClick={handleDownload}>
          Download Catalog (Tracked)
        </Button>
        
        <Button onClick={() => handleProductClick('Herbal Extract A')}>
          View Product (Tracked)
        </Button>
        
        <Button onClick={() => handleContactClick('email')}>
          Contact via Email (Tracked)
        </Button>
      </div>
      
      <div className="text-sm text-gray-600">
        <p>These buttons demonstrate different types of analytics tracking:</p>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>Form submissions</li>
          <li>File downloads</li>
          <li>Product interactions</li>
          <li>Contact method preferences</li>
        </ul>
      </div>
    </div>
  );
}
