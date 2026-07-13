// Shared, plain/functional styling for the admin dashboard — deliberately not the notebook
// theme used on the public site (same reasoning as the PDF being ATS-plain: this is a tool).

export const inputClass =
  "w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500";
export const textareaClass = `${inputClass} min-h-[6rem] resize-y`;
export const labelClass = "block text-sm font-medium text-gray-700 mb-1";
export const helpTextClass = "text-xs text-gray-500 mt-1";
export const buttonPrimaryClass =
  "inline-flex items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors";
export const buttonSecondaryClass =
  "inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors";
export const buttonDangerClass =
  "inline-flex items-center justify-center rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 transition-colors";
export const cardClass = "rounded-lg border border-gray-200 bg-white p-6 shadow-sm";
export const errorTextClass = "text-sm text-red-600";
export const successTextClass = "text-sm text-green-700";
export const tableWrapClass = "overflow-x-auto rounded-lg border border-gray-200 bg-white";
export const thClass = "px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500";
export const tdClass = "px-4 py-3 text-sm text-gray-800 align-top";
