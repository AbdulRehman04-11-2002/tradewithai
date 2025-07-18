import React from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { requestFormSchema, RequestFormValues } from "./requestForm.validation";
import { Check } from 'lucide-react';

interface LCRequestFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: RequestFormValues) => void;
}

const LCRequestFormModal: React.FC<LCRequestFormModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const form = useForm<RequestFormValues>({
    resolver: yupResolver(requestFormSchema),
    defaultValues: {
      bank1Country: "Pakistan",
      bank1City: "Islamabad",
      bank1Name: "Js Bank",
      bank1SwiftCode: "JSKIGJTE",
      contact1FirstName: "Ali",
      contact1PhoneNumber: "SA +9662332332",
      contact1Email: "User@gmail.com",
      contact2FirstName: "Raheel",
      contact2PhoneNumber: "SA +9662332332",
      contact2Email: "User@gmail.com",
    },
  });

  const handleFormSubmit = (values: RequestFormValues) => {
    onSubmit(values);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl p-6 rounded-lg shadow-lg bg-white overflow-y-auto max-h-[90vh]">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-2xl font-bold text-gray-900">LC Request</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
            <div className="flex justify-end space-x-2 mb-4">
              <Button type="button" variant="outline" className="text-black bg-gray-200">Add new Bank</Button>
              <Button type="button" variant="outline" className="text-black bg-orange-200">Add new static Bank</Button>
            </div>

            {/* Bank 1 Section */}
            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <h3 className="font-semibold text-lg text-gray-800 mb-4">Bank 1</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <FormField
                  control={form.control}
                  name="bank1Country"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">Country<span className="text-red-500">*</span></FormLabel>
                      <FormControl>
                        <Input
                          className="h-10 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="bank1City"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">City<span className="text-red-500">*</span></FormLabel>
                      <FormControl>
                        <Input
                          className="h-10 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="bank1Name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">Bank Name<span className="text-red-500">*</span></FormLabel>
                      <FormControl>
                        <Input
                          className="h-10 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="bank1SwiftCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">Swift Code<span className="text-red-500">*</span></FormLabel>
                      <FormControl>
                        <Input
                          className="h-10 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Contact Person 1 Section */}
            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <h3 className="font-semibold text-lg text-gray-800 mb-4">Contact Person 1</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <FormField
                  control={form.control}
                  name="contact1FirstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">First Name<span className="text-red-500">*</span></FormLabel>
                      <FormControl>
                        <Input
                          className="h-10 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contact1PhoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">Phone number<span className="text-red-500">*</span></FormLabel>
                      <FormControl>
                        <Input
                          className="h-10 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contact1Email"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel className="text-gray-700 font-medium">Email<span className="text-red-500">*</span></FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          className="h-10 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Contact Person 2 Section */}
            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <h3 className="font-semibold text-lg text-gray-800 mb-4">Contact Person 2</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <FormField
                  control={form.control}
                  name="contact2FirstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">First Name<span className="text-red-500">*</span></FormLabel>
                      <FormControl>
                        <Input
                          className="h-10 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contact2PhoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">Phone number<span className="text-red-500">*</span></FormLabel>
                      <FormControl>
                        <Input
                          className="h-10 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contact2Email"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel className="text-gray-700 font-medium">Email<span className="text-red-500">*</span></FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          className="h-10 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="flex justify-center mt-4">
              <Button type="button" variant="outline" className="bg-gray-200 hover:bg-blue-50 text-black font-semibold text-lg px-6 py-3">
                ADD NEW CONTACT PERSON
              </Button>
            </div>

            <DialogFooter className="mt-6 flex justify-end">
              <Button type="submit" className="bg-blue-700 hover:bg-blue-700 text-white px-8 py-4 text-lg flex items-center">
                <Check className="w-5 h-5" /> Create Request
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default LCRequestFormModal;
