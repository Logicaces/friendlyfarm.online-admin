import React from 'react';

const GSTSummary = ({ product, currency = '$', showOriginal = true, compact = false }) => {
  if (!product) return null;

  const gstSlab = product.gstSlab || "0%";
  const gst = parseInt(gstSlab.replace('%', '')) || 0;
  
  // Use new gstDetails structure if available, fallback to old structure
  const gstAmount = product.gstDetails?.sale?.gstAmount || product.gstAmount || 0;
  const gstWithoutAmount = product.gstDetails?.sale?.gstWithoutAmount || product.gstWithoutAmount || product.prices?.price || 0;
  const gstWithAmount = product.gstDetails?.sale?.gstWithAmount || product.gstWithAmount || product.prices?.price || 0;
  const originalGstWithoutAmount = product.gstDetails?.original?.gstWithoutAmount || product.originalGstWithoutAmount || product.prices?.originalPrice || 0;
  const originalGstWithAmount = product.gstDetails?.original?.gstWithAmount || product.originalGstWithAmount || product.prices?.originalPrice || 0;

  if (compact) {
    return (
      <div className="text-sm">
        <div className="font-medium text-blue-600 mb-1">
          {gstSlab}
        </div>
        <div className="space-y-1">
          <div className="text-xs text-gray-500">
            <span className="font-semibold">GST:</span> {currency}{gstAmount}
          </div>
          <div className="text-xs text-gray-500">
            <span className="font-semibold">Base:</span> {currency}{gstWithoutAmount}
          </div>
          <div className="text-xs text-green-600 font-semibold">
            <span className="font-semibold">Total:</span> {currency}{gstWithAmount}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border">
      <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">
        GST Breakdown ({gstSlab})
      </h4>
      
      {/* Sale Price Section */}
      <div className="mb-4">
        <h5 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Sale Price</h5>
        <div className="space-y-1 text-xs">
          <div className="flex justify-between">
            <span>Base Price:</span>
            <span>{currency}{gstWithoutAmount}</span>
          </div>
          <div className="flex justify-between">
            <span>GST ({gst}%):</span>
            <span className="text-blue-600">{currency}{gstAmount}</span>
          </div>
          <div className="flex justify-between border-t pt-1 font-semibold text-green-600">
            <span>Total:</span>
            <span>{currency}{gstWithAmount}</span>
          </div>
        </div>
      </div>
      
      {/* Original Price Section */}
      {showOriginal && originalGstWithoutAmount > 0 && (
        <div>
          <h5 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Original Price</h5>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span>Base Price:</span>
              <span>{currency}{originalGstWithoutAmount}</span>
            </div>
            <div className="flex justify-between">
              <span>GST ({gst}%):</span>
              <span className="text-blue-600">{currency}{((originalGstWithoutAmount * gst) / 100).toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t pt-1 font-semibold text-gray-500">
              <span>Total:</span>
              <span>{currency}{originalGstWithAmount}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GSTSummary;

