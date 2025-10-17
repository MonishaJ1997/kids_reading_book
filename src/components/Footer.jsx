import { Link } from "react-router-dom";


export default function Footer() {
  return (
    <footer className="bg-[#0b2e5d] text-white pt-12 pb-4 px-4 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Top: Columns */}
        <div className="flex flex-col md:flex-row md:justify-between gap-10 pb-8">
          {/* Kids Reading */}
          <div>
            <h3 className="font-bold text-lg text-blue-300 mb-3">Kids Reading</h3>
          {/*  <ul className="space-y-3">
              <li className="font-bold text-xl">About us</li>
              <li className="font-bold text-xl">Library</li>
              <li className="font-bold text-xl">Pricing</li>
              <li className="font-bold text-xl">Blog</li>
            </ul>*/}



<ul className="space-y-3">
  <li className="font-bold text-xl">
    <Link to="/about">
      About us
    </Link>
  </li>
  <li className="font-bold text-xl">
    <Link to="/library" >
      Library
    </Link>
  </li>
  <li className="font-bold text-xl">
    <Link to="/pricing" >
      Pricing
    </Link>
  </li>
  <li className="font-bold text-xl">
    
      Blog
    
  </li>
</ul>


          </div>
          {/* Help */}
          <div>
            <h3 className="font-bold text-lg text-blue-300 mb-3">Help</h3>
            <ul className="space-y-3">
              <li className="font-bold text-xl">Support & FAQ</li>
              <li className="font-bold text-xl">Terms of service</li>
              <li className="font-bold text-xl">Privacy</li>
            </ul>
          </div>
          {/* Social Media */}
          <div>
            <h3 className="font-bold text-lg text-blue-300 mb-3">Social Media</h3>
            <div className="flex space-x-7 mt-2">
              {/* Example SVG icons; replace or use your preferred icon library */}
              <a href="#" aria-label="Facebook">
                <svg fill="white" className="w-9 h-9" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.595 0 0 .595 0 1.325v21.351C0 23.405.595 24 1.325 24H12.82V14.709h-3.129V11.08h3.129V8.413c0-3.1 1.893-4.788 4.658-4.788 1.325 0 2.463.099 2.797.143v3.24h-1.918c-1.504 0-1.797.715-1.797 1.763v2.314h3.587l-.467 3.629h-3.12V24h6.116C23.405 24 24 23.405 24 22.676V1.325C24 .595 23.405 0 22.675 0z"/></svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg fill="white" className="w-9 h-9" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.849.07 1.366.062 2.633.333 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.265.070 1.645.070 4.849s-.012 3.584-.07 4.849c-.062 1.366-.333 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.265.058-1.645.070-4.849.070s-3.584-.012-4.849-.07c-1.366-.062-2.633-.333-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12c0-3.204.012-3.584.07-4.849.062-1.366.333-2.633 1.308-3.608C4.516 2.495 5.783 2.224 7.149 2.162 8.415 2.104 8.795 2.092 12 2.092zm0-2.163C8.741 0 8.332.013 7.052.072c-1.672.077-3.219.766-4.464 2.01C1.364 3.327.675 4.874.598 6.546.538 7.825.525 8.234.525 12c0 3.766.013 4.175.073 5.454.077 1.672.766 3.219 2.011 4.464 1.245 1.244 2.792 1.933 4.464 2.01C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.672-.077 3.219-.766 4.464-2.01 1.245-1.245 1.933-2.792 2.011-4.464.06-1.279.072-1.689.072-5.454s-.013-4.175-.073-5.454c-.077-1.672-.766-3.219-2.01-4.464C20.219.675 18.672-.014 17-.072 15.721-.132 15.311-.145 12-.145z"/><path d="M12 5.838A6.162 6.162 0 0 0 5.838 12 6.162 6.162 0 0 0 12 18.162 6.162 6.162 0 0 0 18.162 12 6.162 6.162 0 0 0 12 5.838zm0 10.182A4.02 4.02 0 0 1 7.98 12 4.02 4.02 0 0 1 12 7.98 4.02 4.02 0 0 1 16.02 12 4.02 4.02 0 0 1 12 16.02zm6.406-11.845a1.44 1.44 0 1 0 to.000 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg fill="white" className="w-9 h-9" viewBox="0 0 24 24"><path d="M24 4.557a9.833 9.833 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724 9.864 9.864 0 0 1-3.125 1.197 4.916 4.916 0 0 0-8.38 4.482A13.957 13.957 0 0 1 1.671 3.149a4.916 4.916 0 0 0 1.523 6.556A4.897 4.897 0 0 1 .964 9.1v.062a4.918 4.918 0 0 0 3.946 4.827 4.902 4.902 0 0 1-2.211.084 4.918 4.918 0 0 0 4.588 3.417A9.868 9.868 0 0 1 .96 19.539 13.905 13.905 0 0 0 7.548 21.5c9.142 0 14.307-7.721 13.995-14.646A9.936 9.936 0 0 0 24 4.557z"/></svg>
              </a>
              <a href="#" aria-label="YouTube">
                <svg fill="white" className="w-9 h-9" viewBox="0 0 24 24"><path d="M23.498 6.186a2.994 2.994 0 0 0-2.112-2.113C19.22 3.5 12 3.5 12 3.5s-7.221 0-9.387.573A2.994 2.994 0 0 0 .502 6.186C0 8.369 0 12 0 12s0 3.631.502 5.814a2.994 2.994 0 0 0 2.112 2.113c2.166.573 9.386.573 9.386.573s7.221 0 9.387-.573a2.994 2.994 0 0 0 2.112-2.113C24 15.631 24 12 24 12s0-3.631-.502-5.814zM9.545 15.568V8.431l6.545 3.568-6.545 3.569z"/></svg>
              </a>
            </div>
          </div>
        </div>
        {/* Divider */}
        <div className="border-t border-blue-300/30 my-6" />
        {/* Bottom: Centered text links */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-base text-neutral-200">
          <span>Copyright</span>
          <span>Terms of service</span>
          <span>Privacy</span>
          <span>Blog</span>
          <span>PatentPatent</span>
        </div>
      </div>
    </footer>
  );
}
