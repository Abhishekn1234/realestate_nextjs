export default function Footer(){
  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h4 className="text-lg font-bold mb-2">RealEstate</h4>
          <p className="text-gray-300 text-sm">Find and list properties quickly and securely.</p>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-2">Resources</h4>
          <ul className="text-gray-300 text-sm space-y-1">
            <li>Help Center</li>
            <li>Privacy</li>
            <li>Terms</li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-2">Contact</h4>
          <p className="text-gray-300 text-sm">support@realestate.local</p>
          <p className="text-gray-300 text-sm">+1 555 123 4567</p>
        </div>
      </div>
      <div className="border-t border-gray-800 text-center py-4 text-gray-400 text-sm">© {new Date().getFullYear()} RealEstate. All rights reserved.</div>
    </footer>
  );
}
