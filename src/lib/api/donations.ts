import { supabase } from '../supabase';
import { DonationRecord, DonationFormData, ApiResponse } from '../types';

export const donationsApi = {
  // Check if a CNIC already exists
  async checkExistingRecord(cnic: string): Promise<ApiResponse<DonationRecord | null>> {
    try {
      const { data, error } = await supabase
        .from('donations')
        .select('*')
        .eq('cnic', cnic)
        .maybeSingle(); // Use maybeSingle() instead of single()
      
      if (error) {
        throw error;
      }
      
      if (data) {
        return {
          data: {
            id: data.id,
            cnic: data.cnic,
            name: data.name,
            phone: data.phone,
            donationType: data.donation_type,
            createdAt: data.created_at
          },
          success: true
        };
      }
      
      return { data: null, success: true };
    } catch (error) {
      console.error('Error checking CNIC:', error);
      return { 
        error: 'Failed to check existing record', 
        success: false 
      };
    }
  },

  // Search for a record by CNIC
  async searchRecord(cnic: string): Promise<ApiResponse<DonationRecord | null>> {
    try {
      const { data, error } = await supabase
        .from('donations')
        .select('*')
        .eq('cnic', cnic)
        .maybeSingle(); // Use maybeSingle() instead of single()
      
      if (error) {
        throw error;
      }
      
      if (data) {
        return {
          data: {
            id: data.id,
            cnic: data.cnic,
            name: data.name,
            phone: data.phone,
            donationType: data.donation_type,
            createdAt: data.created_at
          },
          success: true
        };
      }
      
      return { data: null, success: true };
    } catch (error) {
      console.error('Error searching CNIC:', error);
      return { 
        error: 'Failed to search record', 
        success: false 
      };
    }
  },

  // Create a new donation record
  async createDonation(formData: DonationFormData): Promise<ApiResponse<DonationRecord>> {
    try {
      const { data, error } = await supabase
        .from('donations')
        .insert({
          cnic: formData.cnic,
          name: formData.name || null,
          phone: formData.phone || null,
          donation_type: formData.donationType
        })
        .select()
        .single();

      if (error) throw error;
      
      return {
        data: {
          id: data.id,
          cnic: data.cnic,
          name: data.name,
          phone: data.phone,
          donationType: data.donation_type,
          createdAt: data.created_at
        },
        success: true
      };
    } catch (error) {
      console.error('Error creating donation:', error);
      return { 
        error: 'Failed to create donation record', 
        success: false 
      };
    }
  }
};
