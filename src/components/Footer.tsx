export default function Footer() {
  const footerLinks = {
    'Product': ['Spot Trading', 'Futures', 'Margin', 'API', 'Mobile App'],
    'Company': ['About Us', 'Careers', 'Blog', 'Press', 'Security'],
    'Support': ['Help Center', 'Contact Us', 'System Status', 'Fees', 'Legal'],
    'Learn': ['Academy', 'Glossary', 'Market Updates', 'Trading Guides'],
  };

  const socialLinks = [
    { name: 'Twitter', icon: '🐦' },
    { name: 'Discord', icon: '💬' },
    { name: 'Telegram', icon: '📱' },
    { name: 'GitHub', icon: '💻' },
    { name: 'LinkedIn', icon: '💼' },
  ];

  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="container mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-5 gap-8 mb-12">
          {/* Logo and Description */}
          <div className="col-span-2">
            <div className="flex items-center mb-4">
              <img src="/next.svg" alt="Bayse Logo" className="h-8 mr-3" />
              <span className="text-2xl font-bold">Bayse</span>
            </div>
            <p className="text-gray-400 mb-6">
              A leading cryptocurrency exchange platform offering secure trading, 
              advanced tools, and institutional-grade services.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <button
                  key={social.name}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700"
                  title={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-lg mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex justify-between items-center">
            <div className="text-gray-400 text-sm">
              © 2024 Bayse. All rights reserved.
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm">
                Cookie Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm">
                Risk Disclosure
              </a>
            </div>
          </div>
        </div>

        {/* Regulatory Info */}
        <div className="mt-8 p-4 bg-gray-800 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">Regulatory Compliance</p>
              <p className="text-sm">
                Bayse is registered with FINRA and complies with AML/KYC regulations.
                Trading involves risk of loss.
              </p>
            </div>
            <div className="flex space-x-4">
              <div className="px-3 py-1 bg-gray-700 rounded text-sm">FINRA</div>
              <div className="px-3 py-1 bg-gray-700 rounded text-sm">AML</div>
              <div className="px-3 py-1 bg-gray-700 rounded text-sm">KYC</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
