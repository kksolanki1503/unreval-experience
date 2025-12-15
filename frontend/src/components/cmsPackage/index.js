// import AboutHeroSec from "@/components/cmsPackage/CmsPackageHeroSec";
"use client";
import Itinerary from "@/components/cmsPackage/Itinerary";
import Faq from "@/components/cmsPackage/faq/Faq";
// import TripReviewsOurGuests from "@/components/cmsPackage/Trip Reviews our guests";
import Carousal from "@/components/common/carousal/Carousal";
import CmsPackageHero from "@/components/cmsPackage/CmsPackageHeroSec";
import NewsLetter from "@/components/common/newslatter";
import TripHighlights from "@/components/cmsPackage/TripHighlights/TripHighlights";
import WhyBookThisTrip from "@/components/cmsPackage/whybookthistrip/WhyBookThisTrip";
import ReviewFromOurGuest from "@/components/homePage/ReviewFromOurGuest";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { useEffect, useRef, useState } from "react";
import axios from "@/axios/axios";
import { packageData } from "./packageData";
const CmsPackagePage = ({ query }) => {
  // console.log(query, "query");
  const sectionOneRef = useRef(null);
  const sectionTwoRef = useRef(null);
  const [downloadMode, setDownloadMode] = useState(false);
  const [downlaodLoading, setDownlaodLoading] = useState(false);
  const filterData = packageData.filter(
    (data, index) => data.package_location === query
  )[0];
  const generatePdf = async () => {
    try {
    } catch (error) {}
    setDownloadMode(true);
    setDownlaodLoading(true);
    setTimeout(async () => {
      const pdf = new jsPDF("p", "mm", "a4");

      // Function to convert a section to image and add to PDF
      const addSectionToPdf = async (sectionRef, addNewPage = false) => {
        const element = sectionRef.current;
        console.log(element, "element");
        if (!element) return;

        const canvas = await html2canvas(element, { useCORS: true });
        const imgData = canvas.toDataURL("image/png");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        if (addNewPage) {
          pdf.addPage();
        }
        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      };

      // Process each section sequentially
      await addSectionToPdf(sectionOneRef);
      await addSectionToPdf(sectionTwoRef, true);

      pdf.save("download.pdf");

      setDownloadMode(false);
      setDownlaodLoading(false);
    }, 1000);
  };

  // console.log(filterData.tripFaq, "tripFaq filterData");

  useEffect(() => {
    const apiCall = async () => {
      try {
        const API = `/api/cmspackage/getpackage?place=${query}`;
        const response = await axios.get(API);
      } catch (error) {
        console.log(error, "error");
      }
    };

    apiCall();
  }, [query]);

  return (
    <div className="flex flex-col md:gap-[100px] gap-[60px] ">
      {/* <AboutHeroSec /> */}
      <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
        <CmsPackageHero
          packageData={filterData}
          generatePdf={generatePdf}
          downlaodLoading={downlaodLoading}
        />
      </div>

      <TripHighlights />

      <div
        ref={sectionOneRef}
        style={{
          paddingInline: "calc(2.25vw + 1rem)",
          marginTop: downloadMode ? "40px" : 0,
        }}
      >
        <Itinerary
          packageItineraryData={filterData.itinerary}
          downloadMode={downloadMode}
        />
      </div>

      <div
        ref={sectionTwoRef}
        style={{
          paddingInline: "calc(2.25vw + 1rem)",
          marginBlock: downloadMode ? "40px" : 0,
        }}
      >
        <WhyBookThisTrip
          whyBookThisTrip={filterData.whyWeAreWorthIt}
          downloadMode={downloadMode}
        />
      </div>

      {/* <TripReviewsOurGuests /> */}

      <ReviewFromOurGuest />

      <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
        <Faq tripFaq={filterData.tripFaq} />
      </div>
      <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
        <Carousal title="Other related trip’s" />
      </div>

      <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
        <NewsLetter />
      </div>
    </div>
  );
};
export default CmsPackagePage;
