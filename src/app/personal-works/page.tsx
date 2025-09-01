"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase, PersonalWork } from '@/lib/supabase';
import { CometCard } from '@/components/ui/comet-card';
import { ArrowRight } from 'lucide-react';
import './personal-works.css';

export default function PersonalWorksPage() {
  const [works, setWorks] = useState<PersonalWork[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchWorks = async () => {
      try {
        const { data, error } = await supabase
          .from('personal_works')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error fetching works:', error);
          setWorks([]);
          return;
        }

        setWorks(data || []);
      } catch (err) {
        console.error('Error fetching works:', err);
        setWorks([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchWorks();
  }, []);

  if (isLoading) {
    return (
      <div className="w-full bg-white">
        <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6 py-8 sm:py-12 lg:py-16 lg:px-12">
          <main>
            <p className="graytext mb-4">[04] — Personal Works</p>
            <h1 className='custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-left sm:text-left mb-4 sm:mb-8'>Design Explorations</h1>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 mt-8 sm:mt-12 lg:mt-24">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="col-span-1 md:col-span-4 gray-card min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] rounded-lg sm:rounded-xl animate-pulse">
                  <div className="bg-gray-200 h-full w-full rounded-lg"></div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white">
      <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6 py-8 sm:py-12 lg:py-16 lg:px-12">
        <main>
          <p className="graytext mb-4">[04] — Personal Works</p>
          <h1 className='custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-left sm:text-left mb-4 sm:mb-8'>Design Explorations</h1>
          
                      {works.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-600 text-lg">No personal works yet.</p>
                <p className="text-gray-500 mt-2">Add some works through the management panel to see them here.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 mt-8 sm:mt-12 lg:mt-24">
                  {works.map((work) => (
                    <div key={work.id} className={`col-span-1 md:${work.grid_position}`}>
                      <CometCard>
                        <button
                          type="button"
                          className="group flex w-full cursor-pointer flex-col items-stretch rounded-[16px] border-0 gray-card p-2 md:p-4 min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] hover:bg-gray-100 transition-colors duration-300"
                          aria-label={`View ${work.title}`}
                          style={{
                            transformStyle: "preserve-3d",
                            opacity: 1,
                          }}
                        >
                          <div className="mx-2 flex-1">
                            <div className="relative mt-2 w-full h-full p-4">
                              <div className="relative w-full h-full rounded-[16px] overflow-hidden bg-gray-100">
                                <img
                                  loading="lazy"
                                  className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                                  alt={work.title}
                                  src={work.image_url}
                                  style={{
                                    boxShadow: "rgba(0, 0, 0, 0.05) 0px 5px 6px 0px",
                                    opacity: 1,
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                          <div className="mt-2 flex flex-shrink-0 items-center justify-between p-4 font-mono text-gray-800">
                            <div className="text-xs font-medium">{work.title}</div>
                            <div className="text-xs text-gray-500">
                              {work.description ? work.description : new Date(work.created_at).getFullYear()}
                            </div>
                          </div>
                        </button>
                      </CometCard>
                    </div>
                  ))}
                </div>
                
                {/* Show More Works Button - appears after 5th row */}
                {(() => {
                  // Calculate actual rows needed based on grid positions
                  let currentRow = 0;
                  let currentRowWidth = 0;
                  
                  for (const work of works) {
                    const colSpan = parseInt(work.grid_position.replace('col-span-', ''));
                    currentRowWidth += colSpan;
                    
                    if (currentRowWidth >= 12) {
                      currentRow++;
                      currentRowWidth = colSpan; // Start new row
                    }
                  }
                  
                  // If there's a partial row, count it
                  if (currentRowWidth > 0) {
                    currentRow++;
                  }
                  
                  return currentRow >= 5;
                })() && (
                  <div className="text-center mt-12">
                    <Link
                      href="/personal-works-gallery"
                      className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors duration-300 font-medium text-lg"
                    >
                      Show More Works
                      <ArrowRight size={24} />
                    </Link>
                  </div>
                )}
              </>
            )}
        </main>
      </div>
    </div>
  );
}