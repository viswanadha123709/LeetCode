class Solution:
    def concatenatedBinary(self, n: int) -> int:
        mod=(10**9) + 7
        ans=0
        def add(a,b):
            return (a%mod + b%mod)%mod
        
        def calculate(n,curr):
            
            
