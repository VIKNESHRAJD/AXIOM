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
    for(int end=int(a.size())-1;end>0;--end)
        for(int j=0;j<end;++j)
            if(a[j]>a[j+1])
                swap(a[j],a[j+1]);
    show(a);
}
