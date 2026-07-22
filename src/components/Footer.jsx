function Footer() {
  return (
    <footer
      id="contact"
      className="bg-gradient-to-b from-[#dfc39b] to-[#ebc286] text-black px-10 py-16"
    >
      <div className="grid md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-semibold mb-4">Company Info</h3>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Careers</li>
            <li>Social Responsibility</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Help & Support</h3>
          <ul className="space-y-2 text-sm">
            <li>Shipping Info</li>
            <li>Returns</li>
            <li>Refund</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Contact</h3>
          <p className="text-sm">support@luxury.com</p>
        </div>
      </div>

      <div className="mt-10 text-xs text-gray-600">
        © 2026 Luxury Fashion. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
