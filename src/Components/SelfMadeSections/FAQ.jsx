import React from "react";
import { Fade } from "react-awesome-reveal";

const FAQ = () => {
  return (
<div>
   <Fade cascade damping={0.1} triggerOnce>
    <div className="lg:pt-20 md:pt-15 pt-10 lg:px-20 px-5 md:px-8">
    
      <div className="bg-green-50 px-5 py-10 rounded-3xl space-y-3 shadow-2xl">
        <div><h2 className="text-center pb-5 font-bold text-3xl font-[quickSand] text-green-700">Growing  Questions, <br /> Blooming Answers</h2></div>
        {/* Question-01 */}
        <div
          tabIndex={0}
          className="bg-base-100 collapse collapse-arrow border-1 border-green-500 rounded-2xl"
        >
          <input type="checkbox" className="peer" />
          <div className="collapse-title collapse-arrow bg-green-200  text-black-content peer-checked:bg-green-200 peer-checked:text-black
          dark:peer-checked:text-black">
            <div className="flex items-center gap-2">
              <img className="w-5 pt-1" src="/question.png" alt="" />{" "}
              <p className="font-semibold text-black dark:text-black">How do I create an account?</p>
            </div>
          </div>

          <div className="collapse-content bg-primary text-black shadow-2xl peer-checked:bg-gray-50 peer-checked:text-black ">
            <div className="pt-3">
              <i class="fa-solid fa-calendar-check pr-2"></i>
              Click the "Login" button in the top right corner and follow the
              registration process.
            </div>
          </div>
        </div>
        {/* Question-02*/}
        <div
          tabIndex={0}
          className="bg-base-100 collapse collapse-arrow border-1 border-green-500 rounded-2xl"
        >
          <input type="checkbox" className="peer" />
          <div className="collapse-title collapse-arrow bg-green-200  text-black-content peer-checked:bg-green-200 peer-checked:text-black">
            <div className="flex items-center gap-2">
              <img className="w-5 pt-1" src="/question.png" alt="" />{" "}
              <p className="font-semibold text-black dark:text-black">
                How can I join or host a gardening event in my area?
              </p>
            </div>
          </div>
          <div className="collapse-content bg-primary text-black shadow-2xl peer-checked:bg-gray-50 peer-checked:text-black ">
            <div className="pt-3">
              <i class="fa-solid fa-calendar-check pr-2"></i>
              You can explore upcoming events under the "Community Events"
              section. To host your own, simply log in, click “Create Event,”
              and fill in details like date, location, and description. Once
              approved, your event will appear on the community calendar.
            </div>
          </div>
        </div>
        {/* Question-03 */}
        <div
          tabIndex={0}
          className="bg-base-100  collapse collapse-arrow border-1 border-green-500 rounded-2xl"
        >
          <input type="checkbox" className="peer" />
          <div className="collapse-title collapse-arrow bg-green-200  text-black-content peer-checked:bg-green-200 peer-checked:text-black-content">
            <div className="flex items-center gap-2">
              <img className="w-5 pt-1" src="/question.png" alt="" />{" "}
              <p className="font-semibold text-black dark:text-black">
                {" "}
                Can I get answers to specific plant care questions?
              </p>
            </div>
          </div>
          <div className="collapse-content bg-primary text-primary-content peer-checked:bg-gray-50 peer-checked:text-black ">
            <div className="pt-3">
              <i class="fa-solid fa-calendar-check pr-2"></i>
              Yes! Head to the “Ask a Question” section, choose a plant category
              (like succulents or herbs), and post your query. Fellow gardeners
              or experts will respond with tips and solutions, often within a
              few hours.
            </div>
          </div>
        </div>
        {/* Question-04 */}
        <div
          tabIndex={0}
          className="bg-base-100 collapse collapse-arrow border-1 border-green-500 rounded-2xl"
        >
          <input type="checkbox" className="peer" />
          <div className="collapse-title collapse-arrow bg-green-200  text-black-content peer-checked:bg-green-200 peer-checked:text-black ">
            <div className="flex items-center gap-2">
              <img className="w-5 pt-1" src="/question.png" alt="" />{" "}
              <p className="font-semibold text-black dark:text-black">
                {" "}
                How do I find gardeners or groups near me?
              </p>
            </div>
          </div>
          <div className="collapse-content bg-primary text-primary-content peer-checked:bg-gray-50 peer-checked:text-black">
            <div className="pt-3">
              <i class="fa-solid fa-calendar-check pr-2"></i>
              Use the “Find Gardeners” tool to search by location, gardening
              interest (e.g., hydroponics, composting), or skill level. You can
              follow profiles, send messages, or join local gardening circles.
            </div>
          </div>
        </div>
        {/* Question-05 */}
        <div
          tabIndex={0}
          className="bg-base-100 collapse collapse-arrow border-1 border-green-500 rounded-2xl"
        >
          <input type="checkbox" className="peer" />
          <div className="collapse-title collapse-arrow bg-green-200  text-black-content peer-checked:bg-green-200 peer-checked:text-black ">
            <div className="flex items-center gap-2">
              <img className="w-5" src="/question.png" alt="" />{" "}
              <p className="font-semibold text-black dark:text-black">
                {" "}
                Where can I learn about composting, soil health, or organic
                gardening?
              </p>
            </div>
          </div>
          <div className="collapse-content bg-primary text-primary-content peer-checked:bg-gray-50 peer-checked:text-black">
            <div className="pt-3">
              <i class="fa-solid fa-calendar-check pr-2"></i>
              Visit the “Resources” section for blogs, video tutorials,
              downloadable guides, and step-by-step articles. Topics include
              composting basics, soil nutrition, pest control, and eco-friendly
              gardening tips curated by experts.
            </div>
          </div>
        </div>
      </div>
 
    </div>
      </Fade>
    </div>
  );
};

export default FAQ;
