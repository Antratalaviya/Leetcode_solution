/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function (nums) {
    let count = 1;
    let ele = nums[0];

    for (let i = 1; i < nums?.length; i++) {
        if (ele === nums[i]) {
            count++;
        } else {
            count--;
        }

        if (count === 0) {
            ele = nums[i];
            count = 1;
        }
    }
    return ele;
};