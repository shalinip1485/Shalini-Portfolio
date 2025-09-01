import React from 'react';
import Marquee from 'react-fast-marquee';
import styles from './ribbon.module.css';

const ribbonItems = [
  'Frontend Development',
  'Web Designing',
  'Fintech Experience',
  'Responsive Interfaces',
  'Product Thinking',
];

const RibbonSVG = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="40" // Reduced size for small devices
    height="40" // Reduced size for small devices
    viewBox="0 0 50 50"
    fill="none"
    className={`${styles.ribbonSvg} sm:w-50 sm:h-50`} // Responsive size
  >
    <path d="M42.6348 35.5801C42.4765 35.8442 42.2677 36.0746 42.0203 36.258C41.7729 36.4414 41.4919 36.5743 41.1931 36.649C40.8944 36.7238 40.5838 36.7389 40.2793 36.6935C39.9747 36.6482 39.682 36.5433 39.418 36.3848L27.3438 29.1387V42.1875C27.3438 42.8091 27.0968 43.4052 26.6573 43.8448C26.2177 44.2843 25.6216 44.5312 25 44.5312C24.3784 44.5312 23.7823 44.2843 23.3427 43.8448C22.9032 43.4052 22.6563 42.8091 22.6563 42.1875V29.1387L10.582 36.3848C10.3181 36.5431 10.0256 36.648 9.72113 36.6933C9.41668 36.7386 9.10629 36.7236 8.80767 36.6489C8.50906 36.5743 8.22806 36.4416 7.98074 36.2584C7.73341 36.0751 7.5246 35.845 7.36622 35.5811C7.04635 35.048 6.95133 34.4098 7.10205 33.8067C7.25278 33.2036 7.6369 32.6851 8.16993 32.3652L20.4453 25L8.16993 17.6348C7.6369 17.3149 7.25278 16.7964 7.10205 16.1933C6.95133 15.5902 7.04635 14.952 7.36622 14.4189C7.68608 13.8859 8.20459 13.5018 8.80767 13.3511C9.41076 13.2003 10.049 13.2954 10.582 13.6152L22.6563 20.8613V7.8125C22.6563 7.1909 22.9032 6.59476 23.3427 6.15522C23.7823 5.71568 24.3784 5.46875 25 5.46875C25.6216 5.46875 26.2177 5.71568 26.6573 6.15522C27.0968 6.59476 27.3438 7.1909 27.3438 7.8125V20.8613L39.418 13.6152C39.6819 13.4569 39.9744 13.352 40.2789 13.3067C40.5833 13.2614 40.8937 13.2764 41.1923 13.3511C41.491 13.4257 41.7719 13.5584 42.0193 13.7416C42.2666 13.9249 42.4754 14.155 42.6338 14.4189C42.7922 14.6829 42.897 14.9754 42.9423 15.2799C42.9877 15.5843 42.9726 15.8947 42.898 16.1933C42.8233 16.4919 42.6906 16.7729 42.5074 17.0202C42.3242 17.2676 42.094 17.4764 41.8301 17.6348L29.5547 25L41.8301 32.3652C42.363 32.6849 42.7472 33.2032 42.8981 33.806C43.049 34.4089 42.9543 35.047 42.6348 35.5801Z" fill="#07beb8"/>
  </svg>
);

export default function Ribbon() {
  return (
    <div className={styles.ribbon}>
      <Marquee
        speed={30}
        pauseOnHover={false}
        gradient={true}
        gradientColor="#202020"
        gradientWidth={50} // Reduced gradient width for small devices
        className="sm:gradientWidth-70"
      >
        {ribbonItems.map((item, idx) => (
          <div
            key={idx}
            className={`${styles.ribbonItem} text-sm sm:text-base`} // Reduced font size for small devices
          >
            <RibbonSVG />
            <span className={styles.ribbonText}>{item}</span>
          </div>
        ))}
      </Marquee>
    </div>
  );
}