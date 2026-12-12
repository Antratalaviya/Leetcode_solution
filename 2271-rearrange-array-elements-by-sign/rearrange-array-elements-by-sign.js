/**
 * @param {number[]} nums
 * @return {number[]}
 */
var rearrangeArray = function (nums) {
    let reArrangeArray = [];
    let evenIndex = 0;
    let oddIndex = 1;

    for (let i = 0; i < nums?.length; i++) {
        if (nums[i] > 0) {
            reArrangeArray[evenIndex] = nums[i];
            evenIndex += 2;
        } else {
            reArrangeArray[oddIndex] = nums[i];
            oddIndex += 2;
        }
    }
    return reArrangeArray;
};