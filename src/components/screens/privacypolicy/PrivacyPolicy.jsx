import React from 'react'

const PrivacyPolicy = () => {
  return (
    <div className='container_fluid'>
      <div className='py-64'>

      <div className="absolute z-[-1] w-[50%] h-[50%] right-[86%] rounded-full blue__gradient bottom-[290px] " />
      {/* header */}
        <h2 className='text-[80px] font-normal text-[#F0F7FE#F0F7FE] leading-[100%]'>
          Privacy Policy
        </h2>
        <p className='mt-8 text-base font-normal text-[#F0F7FEB8] leading-[140%]'>
          Last updated 6 August, 2024
        </p>
      </div>

      <div className="">
        {/* Introduction Section */}
        <h2 className="privacyHtag">
          Introduction
        </h2>
        <p className="privacyPtag mt-2 w-full sm:w-full  lg:max-w-[814px] md:max-w-[814px]">
          Welcome to Log-U's Privacy Policy. Your privacy is critically important to us.
          This policy explains how we collect, use, and disclose your personal information,
          and your rights regarding this information.
        </p>

        <hr className="border-[#1F3A6E] my-8" />

        {/* Information We Collect Section */}
        <h2 className="privacyHtag">
          Information We Collect
        </h2>
        <p className="privacyPtag mt-2">
          We collect various types of information in connection with the services we
          provide, including:
        </p>

        {/* Personal Information */}
        <h3 className="privacyHtag mt-6">Personal Information</h3>
        <ul className="privacyPtag space-y-2 list-disc list-inside">
          <li>
            Contact Information: Your name, email address, phone number,
            and other contact details.
          </li>
          <li>
            Account Information: Information related to your account, such
            as username and password.
          </li>
        </ul>

        {/* Usage Data */}
        <h3 className="privacyPtag ">Usage Data</h3>
        <ul className="privacyPtag list-disc list-inside space-y-2">
          <li>
            Analytics Data: Information about your use of our website,
            collected via Google Analytics and similar tracking tools.
          </li>
          <li>
            Technical Data: IP address, browser type, operating system,
            referring URLs, and other technical data.
          </li>
        </ul>

        {/* Cookies and Tracking Technologies */}
        <h3 className="privacyHtag mt-6">Cookies and Tracking Technologies</h3>
        <p className="privacyPtag mt-1 w-full sm:w-full lg:max-w-[775px] md:max-w-[775px]">
          We use cookies and similar tracking technologies to track activity on our
          website and store certain information. The technologies we use include:
        </p>

        <ul className="privacyPtag list-disc list-inside space-y-2 mt-6">
          <li>
            Cookies: Small files stored on your device. You can instruct
            your browser to refuse all cookies or to indicate when a cookie is being set.
            However, some parts of our service may not function properly without cookies.
          </li>
          <li>
            Web Beacons: Small electronic files used in our website and
            emails to monitor usage and engagement.
          </li>
        </ul>
      </div>
    </div>
  )
}

export default PrivacyPolicy