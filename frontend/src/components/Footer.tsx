export default function Footer() {
  return (
    <footer className="bg-gray-100 py-6 mt-10">
      <div className="max-w-6xl mx-auto text-center text-gray-500">
        © {new Date().getFullYear()} The Green Chapter. All rights reserved.
      </div>
    </footer>
  );
}
