        mod=(10**9) + 7
        ans=0
        def add(a,b):
            return (a%mod + b%mod)%mod
        
        bit=1        
        for i in range(n,0,-1):
            temp=bin(i)[2:]
            for j in temp[::-1]:
                if j=='1':
                    ans=add(ans,bit)
                bit*=2
        return ans
    def concatenatedBinary(self, n: int) -> int:
class Solution:
