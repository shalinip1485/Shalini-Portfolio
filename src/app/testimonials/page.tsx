// Common star icon component
function StarIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 0L8.89064 5.10936L14 7L8.89064 8.89064L7 14L5.10936 8.89064L0 7L5.10936 5.10936L7 0Z" fill="#07beb8"/>
    </svg>
  );
}
import './testimonials.css';
import { cn } from "@/lib/utils";
import { Marquee } from "@/components/ui/marquee";

const reviews = [
  {
    name: "Sarah Johnson",
    role: "Developer",
    username: "@sarah",
    body: "Gunal is a collaborative team player and a talented UI/UX designer. Their designs are intuitive, user-focused, and always elevate the project.",
    img: "https://avatar.vercel.sh/sarah",
  },
  {
    name: "Michael Chen",
    role: "Developer",
    username: "@michael",
    body: "Gunal's innovative approach to design challenges brought fresh perspectives that elevated our entire brand identity.",
    img: "https://avatar.vercel.sh/michael",
  },
  {
    name: "Emily Rodriguez",
    role: "Developer",
    username: "@emily",
    body: "The user experience Gunal crafted was intuitive, beautiful, and perfectly aligned with our business goals.",
    img: "https://avatar.vercel.sh/emily",
  },
  {
    name: "David Kim",
    role: "Developer",
    username: "@david",
    body: "Gunal's technical expertise combined with his creative flair delivered a product that exceeded all our expectations.",
    img: "https://avatar.vercel.sh/david",
  },
  {
    name: "Lisa Thompson",
    role: "Developer",
    username: "@lisa",
    body: "The visual identity Gunal created perfectly captured our brand essence and resonated with our target audience.",
    img: "https://avatar.vercel.sh/lisa",
  },
  {
    name: "Alex Morgan",
    role: "Developer",
    username: "@alex",
    body: "Gunal's ability to translate complex requirements into elegant solutions made our development process seamless.",
    img: "https://avatar.vercel.sh/alex",
  },
  {
    name: "Alex Morgan",
    role: "Developer",
    username: "@alex",
    body: "Gunal's ability to translate complex requirements into elegant solutions made our development process seamless.",
    img: "https://avatar.vercel.sh/alex",
  },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({
  img,
  name,
  role,
  username,
  body,
}: {
  img: string;
  role: string;
  name: string;
  username: string;
  body: string;
}) => {
  return (
    <figure
      className={cn(
        "flex flex-col items-start gap-4 p-6 w-[300px] h-[400px] cursor-pointer overflow-hidden mx-2 testimonial-card",
      )}
    >
      <div className="flex flex-col gap-2 justify-between h-full w-full">
        <div>
        <div className="flex items-center justify-between w-full">
          <div className='flex items-center gap-2'>
          <p className="rating">5.0<span className='text-gray'>/5</span></p>
          <div className='flex gap-1'>
            {[...Array(5)].map((_, i) => (
              <StarIcon key={i} />
            ))}
          </div>
          </div>
           <svg xmlns="http://www.w3.org/2000/svg" width="58" height="40" viewBox="0 0 58 40" fill="none">
          <path d="M13.5342 0C10.0132 0 6.70296 1.37113 4.21323 3.86081C1.72349 6.35055 0.352356 9.66079 0.352356 13.1818C0.352356 14.9922 0.652559 16.7045 1.24469 18.2711C1.85598 19.8885 2.76351 21.3111 3.94207 22.4994C6.44945 25.0274 10.0632 26.3636 14.3925 26.3636C14.4256 26.3636 14.4507 26.3655 14.469 26.3679C14.6003 26.725 14.4635 28.257 12.879 30.8097C11.2179 33.486 8.70878 36.0583 5.9951 37.8669C5.56817 38.1515 5.37782 38.682 5.52649 39.1731C5.67511 39.6642 6.12771 40 6.64079 40C8.88312 40 13.8727 38.4844 18.428 34.3091C22.2089 30.8436 26.716 24.514 26.716 14.0402C26.716 10.081 25.3502 6.4831 22.8703 3.90913C20.4415 1.38825 17.1259 0 13.5342 0Z" fill="#454545"/>
          <path d="M53.8208 3.90907C51.3921 1.38825 48.0765 0 44.4847 0C40.9638 0 37.6535 1.37113 35.1638 3.86081C32.674 6.35055 31.3029 9.66079 31.3029 13.1818C31.3029 14.9922 31.6031 16.7045 32.1953 18.2711C32.8065 19.8885 33.7141 21.3111 34.8926 22.4994C37.4 25.0274 41.0138 26.3636 45.3431 26.3636C45.3762 26.3636 45.4013 26.3655 45.4196 26.3679C45.5509 26.725 45.4141 28.257 43.8296 30.8097C42.1685 33.4861 39.6593 36.0583 36.9457 37.8669C36.5187 38.1515 36.3284 38.682 36.477 39.1731C36.6257 39.6642 37.0783 40 37.5914 40C39.8337 40 44.8232 38.4844 49.3786 34.3091C53.1595 30.8436 57.6665 24.514 57.6665 14.0402C57.6665 10.081 56.3007 6.48304 53.8208 3.90907Z" fill="#454545"/>
        </svg>
        </div>
        <h1 className='leading-8 mt-4'>{body}</h1>
        </div>
        <div className='flex items-center gap-2'>
          <div className="userImg w-10 h-10 rounded-full overflow-hidden">
            <img src={img} alt={name} className="w-full h-full object-cover" />
          </div>
          <div>
          <p className="mt-2 font-medium text-white text-sm">{name}</p>
          <p className="mt-2 font-light text-gray text-sm">{role}</p>
          </div>
        </div>
      </div>
    </figure>
  );
};

export default function TestimonialsPage() {
  return (
    <div className="w-full testimonials-bg py-10 sm:py-12 lg:py-16 lg:px-12">
      <div className="mx-auto mt-2 px-4 lg:px-12 container">
        <main>
          <p className="graytext mb-6 text-center">[05] — Testimonials</p>
          <h1 className='custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center sm:text-center mb-4 sm:mb-8 text-white'>Don't take my <br /> word for it <span className='text-primary'>*</span></h1>
          <p className="text-white mb-6 text-center"><span className='text-primary'>*</span> Take theirs</p>
          
          {/* Testimonials Marquee */}
          <div className="relative flex w-full flex-col items-center justify-center overflow-hidden mt-16 text-white">
            <Marquee pauseOnHover className="[--duration:20s]">
              {firstRow.map((review) => (
                <ReviewCard key={review.username} {...review} />
              ))}
            </Marquee>
            <div className="testimonial-gradient-left hidden sm:block"></div>
            <div className="testimonial-gradient-right hidden sm:block"></div>
          </div>
        </main>
      </div>
    </div>
  );
}