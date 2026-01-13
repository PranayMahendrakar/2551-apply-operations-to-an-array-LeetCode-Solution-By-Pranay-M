/**
 * @param {number[]} nums
  * @return {number[]}
   */
   var applyOperations = function(nums) {
       const n = nums.length;
           for (let i = 0; i < n - 1; i++) {
                   if (nums[i] === nums[i + 1]) {
                               nums[i] *= 2;
                                           nums[i + 1] = 0;
                                                   }
                                                       }
                                                           const result = nums.filter(x => x !== 0);
                                                               while (result.length < n) result.push(0);
                                                                   return result;
                                                                   };