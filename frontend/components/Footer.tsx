export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Government Portal</h3>
            <p className="text-gray-400 text-sm">
              Providing accessible government services to all citizens.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="text-gray-400">Services</span>
              </li>
              <li>
                <span className="text-gray-400">About Us</span>
              </li>
              <li>
                <span className="text-gray-400">Contact</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Phone: 1-800-GOV-HELP</li>
              <li>Email: support@gov.portal</li>
              <li>Hours: Mon-Fri 8:00 AM - 6:00 PM</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Government Portal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
