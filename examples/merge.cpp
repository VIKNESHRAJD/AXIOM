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
    function<void(int,int)> split = [&](int l,int r){
        if(r-l<2) return;
        int m=(l+r)/2;
        split(l,m);
        split(m,r);
        vector<int> temp;
        int i=l,j=m;
        while(i<m || j<r){
            if(j==r || (i<m && a[i]<=a[j]))
                temp.push_back(a[i++]);
            else temp.push_back(a[j++]);
        }
        copy(temp.begin(),temp.end(),a.begin()+l);
    };
    split(0,a.size());
    show(a);
}
