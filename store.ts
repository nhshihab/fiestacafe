
import { useState, useEffect } from 'react';
import { SiteData } from './types';
import { INITIAL_DATA } from './constants';
import { createClient } from 'https://esm.sh/@supabase/supabase-js';

const STORAGE_KEY = 'fiesta_cafe_data_v1';
const SUPABASE_URL = 'https://bozgvnmdzoyhvboxghwx.supabase.co';
const SUPABASE_KEY = 'sb_publishable_1L77aZihPUmtt8Mh22QuAg_KGQD3SxY';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

export const useStore = () => {
  const [data, setData] = useState<SiteData>(INITIAL_DATA);
  const [isLoading, setIsLoading] = useState(true);

  // Initial fetch from Supabase, fallback to LocalStorage or INITIAL_DATA
  useEffect(() => {
    const initData = async () => {
      try {
        const { data: remoteData, error } = await supabase
          .from('restaurant_cms')
          .select('payload')
          .eq('id', 1)
          .maybeSingle();

        if (remoteData && remoteData.payload && Object.keys(remoteData.payload).length > 0) {
          setData(remoteData.payload);
        } else {
          // Fallback to LocalStorage if remote is empty or doesn't exist
          const saved = localStorage.getItem(STORAGE_KEY);
          if (saved) {
            setData(JSON.parse(saved));
          } else {
            setData(INITIAL_DATA);
          }
        }
      } catch (e) {
        console.warn("Supabase fetch failed, using LocalStorage fallback:", e);
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) setData(JSON.parse(saved));
      } finally {
        setIsLoading(false);
      }
    };

    initData();
  }, []);

  const updateData = (updater: (prev: SiteData) => SiteData) => {
    setData(updater);
  };

  const saveToDisk = async () => {
    try {
      // Save locally first
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      
      // Sync to Supabase - this pushes the entire state including items and password
      const { error } = await supabase
        .from('restaurant_cms')
        .upsert({ 
          id: 1, 
          payload: data, 
          updated_at: new Date().toISOString() 
        }, { onConflict: 'id' });

      if (error) throw error;
      console.log("Site state successfully synced to Supabase.");
    } catch (e) {
      console.error("Critical sync error:", e);
      alert("Failed to sync changes to database. They are saved in your browser locally for now.");
      throw e;
    }
  };

  return { data, updateData, saveToDisk, isLoading };
};
