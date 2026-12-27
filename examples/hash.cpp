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
    int m=int(a.size())+1;
    vector<int> slots(m,-1); // positive keys
    for(int x:a){
        int i=x%m;
        while(slots[i]!=-1 && slots[i]!=x)
            i=(i+1)%m;
        slots[i]=x;
    }
    show(slots);
}
