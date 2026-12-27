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

void show(const vector<int>& nums){
    for(int x:nums) cout << x << " ";
    cout << "\n";
}
int main(){
    vector<int> a{8,3,7,2,6,4,9,1};
    function<void(int,int)> quick = [&](int l,int r){
        if(l>=r) return;
        int k=l;
        for(int i=l;i<r;++i)
            if(a[i]<=a[r]) swap(a[i],a[k++]);
        swap(a[k],a[r]);
        quick(l,k-1);
        quick(k+1,r);
    };
    quick(0,int(a.size())-1);
    show(a);
}
