        for i in range(k):
            if n%k==0:
                return turns
            n*=10
            n+=1
            if n%k in clock:
                return -1
            clock.add(n%k)
            turns+=1
        return -1
            turns+=1

