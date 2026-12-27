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
    for(int i=1;i<int(a.size());++i)
        for(int j=i;j && a[j]<a[j-1];--j)
            swap(a[j],a[j-1]);
    show(a);
}
