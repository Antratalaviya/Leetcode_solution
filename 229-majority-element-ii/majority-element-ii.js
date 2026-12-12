/**
 * @param {number[]} nums
 * @return {number[]}
 */
var majorityElement = function (nums) {
    let ele1 = nums[0];
    let ele2 = null;
    let count1 = 1;
    let count2 = 0;

    for (let i = 1; i < nums?.length; i++) {
        if (nums[i] === ele1) {
            count1++;
        } else if (nums[i] === ele2) {
            count2++;
        } else if (count1 === 0) {
            ele1 = nums[i];
            count1++;
        } else if (count2 === 0) {
            ele2 = nums[i];
            count2++;
        } else {
            count1--;
            count2--;
        }
    }

    count1 = 0;
    count2 = 0;

    for (let num of nums) {
        if (num === ele1) {
            count1++;
        } 
        if (num === ele2) {
            count2++;
        }
    }

    let ans = [];
    if (count1 > Math.floor(nums?.length / 3)) {
        ans.push(ele1);
    }
    if (ele2 !== null && count2 > Math.floor(nums?.length / 3)) {
        ans.push(ele2);
    }

    return ans;
};