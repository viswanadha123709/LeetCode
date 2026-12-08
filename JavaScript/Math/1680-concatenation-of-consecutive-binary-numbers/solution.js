class Solution:
    def concatenatedBinary(self, n: int) -> int:
        mod=(10**9) + 7
        ans=0
        def add(a,b):
            return (a%mod + b%mod)%mod
        
        bit=0        
        for i in range(1,n+1):
            temp=bin(i)[2:]
        final=''.join(arr)
        bit=0
        for i in final[::-1]:
            if i=='1':
                ans=add(ans,2**bit)
            bit+=1

        return ans
            for j in temp[::-1]:
                if j=='1':
                    ans=add(ans,2**bit
                )
            
