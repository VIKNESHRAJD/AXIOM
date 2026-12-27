#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

int main(){
    vector<int> a{3,7,1,4,9,2,8,5};
    vector<int> bit(a.size()+1);
    for(int k=0;k<int(a.size());++k)
        for(int i=k+1;i<int(bit.size());i+=i&-i)
            bit[i]+=a[k];
    auto prefix=[&](int i){
        int sum=0;
        while(i){ sum+=bit[i]; i-=i&-i; }
        return sum;
    };
    cout << prefix(6)-prefix(2);
}
