        for i in range(k)
            if n%k==0:
                return turns
            n*=10
            n+=1
        turns=1
        while n<k:
            n*=10
            n+=1
            turns+=1
            if n%k in clock:
                return -1
            clock.add(n%k)
            turns+=1

class Solution:
    def smallestRepunitDivByK(self, k: int) -> int:
        clock=set()
        n=1
