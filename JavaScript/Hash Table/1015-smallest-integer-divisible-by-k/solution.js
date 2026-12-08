class Solution:
    def smallestRepunitDivByK(self, k: int) -> int:
        n=1
        for i in range(k):
            if n%k==0:
                return i+1
            n*=10
            n+=1
        return -1
