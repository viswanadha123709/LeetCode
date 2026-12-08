        while True:
            if n%k==0:
                return turns
            n*=10
            n+=1
            turns+=1
            n+=1
            n*=10
        while n<k:
        turns=1
        n=1
        clock=set()
    def smallestRepunitDivByK(self, k: int) -> int:
class Solution:
            if n%k in clock:
                return -1
            clock.add(n%k)
            turns+=1
        

