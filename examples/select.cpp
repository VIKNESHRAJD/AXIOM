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
    for(int i=0;i<int(a.size())-1;++i){
        int k=i;
        for(int j=i+1;j<int(a.size());++j)
            if(a[j]<a[k]) k=j;
        swap(a[i],a[k]);
    }
    show(a);
}
