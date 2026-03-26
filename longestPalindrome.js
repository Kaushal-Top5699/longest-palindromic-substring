const longestPalindrome = (s) => {
    var res = ""
    var length = 0
    function expand(left, right) {
        let tempS = ""
        let tempL = 0
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            if (left === right) {
                tempS += s[left]
                tempL += 1
            } else {
                tempS = s[left] + tempS + s[right]
                tempL += 2
            }
            left -= 1
            right += 1
        }
        if (tempL > length) {
            length = tempL
            res = tempS
        }
    }
    for (let i = 0; i < s.length; i++) {
        expand(i, i)
        expand(i, i + 1)
    }
    return res
}

let str = "baab"
console.log(longestPalindrome(str))