import Image from "next/image";

const TermsandConditionsPage = () => {
  return (
    <div className="">
      <div className="mx-[2.25vw] mt-[2.25vw] md:h-[400px] h-auto relative overflow-hidden rounded-2xl  ">
        <Image
          src={"/booking/bookingbackground.jpg"}
          alt="image"
          layout="responsive"
          className="object-cover bg-bottom "
          width={500}
          height={400}
        />
        <div className="absolute top-0 left-0 flex items-center justify-center w-full h-full font-bold text-white md:text-5xl tem-2xl">
          Term and Conditions
        </div>
      </div>
      <div className="">
        <div className="px-[2.25vw] mt-[2.25vw] flex flex-col md:gap-[8px] gap-[6px]">
          <p>
            <span>
              &nbsp;This page represents the legal terms and conditions of
              Unravel Experiences. These Terms and Conditions
              (&quot;Terms&quot;) govern your use of the website, the app, or
              any travelling experience. By using our services, you agree to
              abide by these Terms.
            </span>
          </p>
          <ol>
            <li>
              <strong> Booking and Payments</strong>
            </li>
          </ol>
          <ul className="space-y-2">
            <li>
              <span>All bookings are subject to availability.</span>
            </li>
            <li>
              <span>
                Full or partial payment may be required at the time of booking.
              </span>
            </li>
            <li>
              <span>
                Payments can be made via credit/debit cards, UPI, bank
                transfers, or other accepted methods.
              </span>
            </li>
            <li>
              <span>Prices are subject to change without prior notice.</span>
            </li>
          </ul>
          <ol className="space-y-2" start="2">
            <li>
              <strong> Cancellation and Refund Policy</strong>
            </li>
          </ol>
          <ul className="space-y-2">
            <li>
              <span>
                Full cancellations are allowed only if requested at least 30
                days before departure. After this, eligible refunds may be
                granted based on the cancellation policies of the booked
                services. Our team will provide exact details at the time of
                booking. For more information, contact our support team.
              </span>
            </li>
            <li>
              <span>
                Cancellations made less than 30 days before departure may not be
                eligible for a refund.
              </span>
            </li>
            <li>
              <span>
                Refund processing time may vary based on the payment method.
              </span>
            </li>
            <li>
              <span>
                Unravel Experiences reserves the right to cancel trips due to
                unforeseen circumstances, in which case a full refund or
                alternative booking will be offered.
              </span>
            </li>
          </ul>
          <ol start="3">
            <li>
              <strong> Travel Documents and Requirements</strong>
            </li>
          </ol>
          <ul className="space-y-2">
            <li>
              <span>
                Customers are responsible for ensuring they have valid
                passports, visas, and other crucial travel documents.
              </span>
            </li>
            <li>
              <span>
                Unravel Experiences is not liable for any denial of entry due to
                incomplete or unauthorised documents.
              </span>
            </li>
          </ul>
          <ol start="4">
            <li>
              <strong> Health and Safety</strong>
            </li>
          </ol>
          <ul className="space-y-2">
            <li>
              <span>
                Travelers are responsible for meeting health and required
                medical procedures.
              </span>
            </li>
            <li>
              <span>
                Unravel Experiences is not liable for any health-related issues
                during the trip.
              </span>
            </li>
          </ul>
          <ol start="5">
            <li>
              <strong> Itinerary Changes</strong>
            </li>
          </ol>
          <ul className="space-y-2">
            <li>
              <span>
                Unravel Experiences reserves the right to modify trip
                itineraries due to weather conditions, safety concerns, or any
                operational reasons.
              </span>
            </li>
            <li>
              <span>
                Alternative arrangements will be made wherever possible.
              </span>
            </li>
          </ul>
          <ol start="6">
            <li>
              <strong> Liability and Responsibilities</strong>
            </li>
          </ol>
          <ul className="space-y-2">
            <li>
              <span>
                Unravel Experiences acts as a mediator between customers and
                service providers (hotels, airlines, transport, etc.) and is not
                liable for any loss, injury, or damage caused by third parties.
              </span>
            </li>
            <li>
              <span>
                Customers participate in adventurous activities at their own
                risk.
              </span>
            </li>
          </ul>
          <ol start="7">
            <li>
              <strong> Code of Conduct</strong>
            </li>
          </ol>
          <ul className="space-y-2">
            <li>
              <span>
                Travelers must respect local customs, laws, and fellow
                travelers.
              </span>
            </li>
            <li>
              <span>
                Any misconduct may result in removal from the trip without a
                refund.
              </span>
            </li>
          </ul>
          <ol start="8">
            <li>
              <strong> Intellectual Property</strong>
            </li>
          </ol>
          <ul className="space-y-2">
            <li>
              <span>
                All content on our website, including text, images, and logos,
                is the property of Unravel Experiences and may not be copied or
                reproduced without permission.
              </span>
            </li>
          </ul>
          <p>&nbsp;</p>
          <p>
            <strong>Cancellation And Refund Policy&nbsp;</strong>
          </p>
          <p>
            <span>
              We understand the sudden shift in your trip plans; however, at
              Unravel Experience, we have a certain cancellation policy. Below
              is our cancellation and refund policy to ensure transparency and
              fairness.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
export default TermsandConditionsPage;
