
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
            }
            a = (a * a) % mod;
            b /= 2;
        }

        return ans;
    }
}
