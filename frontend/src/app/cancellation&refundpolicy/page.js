const { default: Image } = require("next/image");

const CancellationandRefundPolicy = () => {
  return (
    <div className="">
      <div className="mx-[2.25vw] mt-[2.25vw] md:h-[400px] h-auto relative overflow-hidden rounded-2xl w-fit border">
        <Image
          src={"/booking/bookingbackground.jpg"}
          alt="image"
          layout="responsive"
          className="object-cover bg-bottom "
          width={500}
          height={400}
        />
        <div className="absolute top-0 left-0 flex items-center justify-center w-full h-full font-bold text-white capitalize md:text-5xl tem-2xl">
          Cancellation and refund policy
        </div>
      </div>
      <div className="">
        <div className="px-[2.25vw] mt-[2.25vw] flex flex-col md:gap-[8px] gap-[6px]">
          <ol>
            <li>
              <strong> Cancellation Policy</strong>
            </li>
          </ol>
          <ul className="space-y-2">
            <li>
              <span>
                Cancellations must be requested in writing via email at [Email
                Address] or through our customer support.
              </span>
            </li>
            <li>
              <span>Cancellations made </span>
              <strong>30 days or more before the departure date</strong>
              <span> are eligible for a refund as per our refund policy.</span>
            </li>
            <li>
              <strong>
                Cancellations made less than 30 days before departure are
                non-refundable.
              </strong>
            </li>
            <li>
              <span>
                No refunds will be provided for no-shows or last-minute
                cancellations.
              </span>
            </li>
          </ul>
          <ol start="2">
            <li>
              <strong> Refund Policy</strong>
            </li>
          </ol>
          <ul className="space-y-2">
            <li>
              <span>Refunds are only applicable for cancellations made </span>
              <strong>at least 30 days before departure.</strong>
            </li>
            <li>
              <span>
                The refund amount will be subject to applicable cancellation
                fees and deductions, which may include administrative fees,
                service charges, and third-party costs (hotels, airlines, etc.).
              </span>
            </li>
            <li>
              <span>Refunds will be processed within </span>
              <strong>7-14 business days</strong>
              <span> after the cancellation request is approved.</span>
            </li>
            <li>
              <span>
                The refund will be issued via the original payment method.
              </span>
            </li>
          </ul>
          <ol start="3">
            <li>
              <strong> Changes and Rescheduling</strong>
            </li>
          </ol>
          <ul className="space-y-2">
            <li>
              <span>
                If you wish to modify your booking, requests must be made{" "}
              </span>
              <strong>at least 30 days before departure</strong>
              <span>
                , and changes will be subject to availability and additional
                charges.
              </span>
            </li>
            <li>
              <span>
                Rescheduling within 30 days of departure may not be possible.
              </span>
            </li>
          </ul>
          <ol start="4">
            <li>
              <strong> Trip Cancellations by Unravel Experiences</strong>
            </li>
          </ol>
          <p>
            <span>
              In the rare event that we need to cancel a trip due to unforeseen
              circumstances (such as natural disasters, government restrictions,
              or safety concerns), we will offer you:
            </span>
          </p>
          <ul>
            <li>
              <span>A full refund of your trip&nbsp;</span>
            </li>
          </ul>
          <p>
            <span>
              Unravel Experiences is not responsible for additional costs
              incurred by travelers, such as visa fees, flight tickets, or
              accommodation booked separately.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
export default CancellationandRefundPolicy;
