import { supabase } from '../supabase';
import { DonationRecord, DonationFormData, ApiResponse } from '../types';

export const donationsApi = {
  // Check if a CNIC already exists (returns all records for that CNIC)
  async checkExistingRecord(cnic: string): Promise<ApiResponse<DonationRecord[]>> {
    try {
      const { data, error } = await supabase
        .from('donations')
        .select('*')
        .eq('cnic', cnic)
        .order('created_at', { ascending: false }); // Most recent first

      if (error) {
        throw error;
      }

      const records = data.map(record => ({
        id: record.id,
        cnic: record.cnic,
        name: record.name,
        phone: record.phone,
        donationType: record.donation_type,
        createdAt: record.created_at
      }));

      return {
        data: records,
        success: true
      };
    } catch (error) {
      console.error('Error checking CNIC:', error);
      return {
        error: 'Failed to check existing record',
        success: false
      };
    }
  },

  // Search for records by CNIC (returns all records for that CNIC)
  async searchRecord(cnic: string): Promise<ApiResponse<DonationRecord[]>> {
    try {
      const { data, error } = await supabase
        .from('donations')
        .select('*')
        .eq('cnic', cnic)
        .order('created_at', { ascending: false }); // Most recent first

      if (error) {
        throw error;
      }

      const records = data.map(record => ({
        id: record.id,
        cnic: record.cnic,
        name: record.name,
        phone: record.phone,
        donationType: record.donation_type,
        createdAt: record.created_at
      }));

      return {
        data: records,
        success: true
      };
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
