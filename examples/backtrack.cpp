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
    vector<int> a{8,3,7,2,6,4,9,1};
    function<bool(int,int)> subset=[&](int i,int goal){
        if(!goal) return true;
        if(i==int(a.size()) || goal<0) return false;
        return subset(i+1,goal-a[i]) || subset(i+1,goal);
    };
    cout << boolalpha << subset(0,9);
}
