// The 3D office is a separate small page in public/office-tour-3d. It loads its 3D code only
// after "Start Tour" is pressed, so this section does not slow the Contact page.
const OfficeTour = () => (
  <section className="relative w-[85%] mx-auto pb-20">
    <div className="text-center mb-10">
      <h2 className="text-3xl md:text-4xl font-bold text-white">
        Step Inside <span className="text-[#25baff]">Our Office</span>
      </h2>
      <p className="text-gray-400 mt-3">Walk around and see where we work.</p>
    </div>
    <iframe
      src="/office-tour-3d/index.html"
      title="3D tour of the Digital WebGuider office"
      loading="lazy"
      allow="fullscreen"
      className="block w-full rounded-2xl border border-[#25baff]/20"
      style={{ height: "80vh", minHeight: "480px" }}
    />
  </section>
);

export default OfficeTour;
