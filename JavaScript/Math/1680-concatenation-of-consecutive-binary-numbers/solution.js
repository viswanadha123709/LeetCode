
            for (int j = temp.length() - 1; j >= 0; j--) {
                if (temp.charAt(j) == '1') {
                    ans = (ans + power(2, bit, mod)) % mod;
                }
                bit++;
            }
        }

        return (int) ans;
    }

    public long power(long a, long b, long mod) {
        long ans = 1;

        while (b > 0) {
            if (b % 2 == 1) {
                ans = (ans * a) % mod;
        for (int i = n; i > 0; i--) {
            String temp = Integer.toBinaryString(i);
        long bit = 0;

        long ans = 0;

class Solution {
    public int concatenatedBinary(int n) {
        long mod = (long)(1e9 + 7);
